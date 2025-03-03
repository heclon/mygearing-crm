/* eslint-disable */
"use client";
import * as React from "react";
import {
  Button,
  Flex,
  Grid,
  SelectField,
  TextField,
} from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getMembership } from "./graphql/queries";
import { updateMembership } from "./graphql/mutations";
const client = generateClient();
export default function MembershipUpdateForm(props) {
  const {
    membershipId: membershipIdProp,
    membership: membershipModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    membershipId: "",
    name: "",
    priceAUD: "",
    credits: "",
  };
  const [membershipId, setMembershipId] = React.useState(
    initialValues.membershipId
  );
  const [name, setName] = React.useState(initialValues.name);
  const [priceAUD, setPriceAUD] = React.useState(initialValues.priceAUD);
  const [credits, setCredits] = React.useState(initialValues.credits);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = membershipRecord
      ? { ...initialValues, ...membershipRecord }
      : initialValues;
    setMembershipId(cleanValues.membershipId);
    setName(cleanValues.name);
    setPriceAUD(cleanValues.priceAUD);
    setCredits(cleanValues.credits);
    setErrors({});
  };
  const [membershipRecord, setMembershipRecord] =
    React.useState(membershipModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = membershipIdProp
        ? (
            await client.graphql({
              query: getMembership.replaceAll("__typename", ""),
              variables: { membershipId: membershipIdProp },
            })
          )?.data?.getMembership
        : membershipModelProp;
      setMembershipRecord(record);
    };
    queryData();
  }, [membershipIdProp, membershipModelProp]);
  React.useEffect(resetStateValues, [membershipRecord]);
  const validations = {
    membershipId: [{ type: "Required" }],
    name: [],
    priceAUD: [{ type: "Required" }],
    credits: [],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          membershipId,
          name: name ?? null,
          priceAUD,
          credits: credits ?? null,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await client.graphql({
            query: updateMembership.replaceAll("__typename", ""),
            variables: {
              input: {
                membershipId: membershipRecord.membershipId,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "MembershipUpdateForm")}
      {...rest}
    >
      <TextField
        label="Membership id"
        isRequired={true}
        isReadOnly={true}
        value={membershipId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              membershipId: value,
              name,
              priceAUD,
              credits,
            };
            const result = onChange(modelFields);
            value = result?.membershipId ?? value;
          }
          if (errors.membershipId?.hasError) {
            runValidationTasks("membershipId", value);
          }
          setMembershipId(value);
        }}
        onBlur={() => runValidationTasks("membershipId", membershipId)}
        errorMessage={errors.membershipId?.errorMessage}
        hasError={errors.membershipId?.hasError}
        {...getOverrideProps(overrides, "membershipId")}
      ></TextField>
      <SelectField
        label="Name"
        placeholder="Please select an option"
        isDisabled={false}
        value={name}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              membershipId,
              name: value,
              priceAUD,
              credits,
            };
            const result = onChange(modelFields);
            value = result?.name ?? value;
          }
          if (errors.name?.hasError) {
            runValidationTasks("name", value);
          }
          setName(value);
        }}
        onBlur={() => runValidationTasks("name", name)}
        errorMessage={errors.name?.errorMessage}
        hasError={errors.name?.hasError}
        {...getOverrideProps(overrides, "name")}
      >
        <option
          children="Investor"
          value="INVESTOR"
          {...getOverrideProps(overrides, "nameoption0")}
        ></option>
        <option
          children="Agency"
          value="AGENCY"
          {...getOverrideProps(overrides, "nameoption1")}
        ></option>
        <option
          children="Business"
          value="BUSINESS"
          {...getOverrideProps(overrides, "nameoption2")}
        ></option>
      </SelectField>
      <TextField
        label="Price aud"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={priceAUD}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              membershipId,
              name,
              priceAUD: value,
              credits,
            };
            const result = onChange(modelFields);
            value = result?.priceAUD ?? value;
          }
          if (errors.priceAUD?.hasError) {
            runValidationTasks("priceAUD", value);
          }
          setPriceAUD(value);
        }}
        onBlur={() => runValidationTasks("priceAUD", priceAUD)}
        errorMessage={errors.priceAUD?.errorMessage}
        hasError={errors.priceAUD?.hasError}
        {...getOverrideProps(overrides, "priceAUD")}
      ></TextField>
      <TextField
        label="Credits"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={credits}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              membershipId,
              name,
              priceAUD,
              credits: value,
            };
            const result = onChange(modelFields);
            value = result?.credits ?? value;
          }
          if (errors.credits?.hasError) {
            runValidationTasks("credits", value);
          }
          setCredits(value);
        }}
        onBlur={() => runValidationTasks("credits", credits)}
        errorMessage={errors.credits?.errorMessage}
        hasError={errors.credits?.hasError}
        {...getOverrideProps(overrides, "credits")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(membershipIdProp || membershipModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(membershipIdProp || membershipModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
