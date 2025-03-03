/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getPropertyLoan } from "./graphql/queries";
import { updatePropertyLoan } from "./graphql/mutations";
const client = generateClient();
export default function PropertyLoanUpdateForm(props) {
  const {
    propertyLoanId: propertyLoanIdProp,
    propertyLoan: propertyLoanModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    propertyLoanId: "",
  };
  const [propertyLoanId, setPropertyLoanId] = React.useState(
    initialValues.propertyLoanId
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = propertyLoanRecord
      ? { ...initialValues, ...propertyLoanRecord }
      : initialValues;
    setPropertyLoanId(cleanValues.propertyLoanId);
    setErrors({});
  };
  const [propertyLoanRecord, setPropertyLoanRecord] = React.useState(
    propertyLoanModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = propertyLoanIdProp
        ? (
            await client.graphql({
              query: getPropertyLoan.replaceAll("__typename", ""),
              variables: { propertyLoanId: propertyLoanIdProp },
            })
          )?.data?.getPropertyLoan
        : propertyLoanModelProp;
      setPropertyLoanRecord(record);
    };
    queryData();
  }, [propertyLoanIdProp, propertyLoanModelProp]);
  React.useEffect(resetStateValues, [propertyLoanRecord]);
  const validations = {
    propertyLoanId: [{ type: "Required" }],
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
          propertyLoanId,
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
            query: updatePropertyLoan.replaceAll("__typename", ""),
            variables: {
              input: {
                propertyLoanId: propertyLoanRecord.propertyLoanId,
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
      {...getOverrideProps(overrides, "PropertyLoanUpdateForm")}
      {...rest}
    >
      <TextField
        label="Property loan id"
        isRequired={true}
        isReadOnly={true}
        value={propertyLoanId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              propertyLoanId: value,
            };
            const result = onChange(modelFields);
            value = result?.propertyLoanId ?? value;
          }
          if (errors.propertyLoanId?.hasError) {
            runValidationTasks("propertyLoanId", value);
          }
          setPropertyLoanId(value);
        }}
        onBlur={() => runValidationTasks("propertyLoanId", propertyLoanId)}
        errorMessage={errors.propertyLoanId?.errorMessage}
        hasError={errors.propertyLoanId?.hasError}
        {...getOverrideProps(overrides, "propertyLoanId")}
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
          isDisabled={!(propertyLoanIdProp || propertyLoanModelProp)}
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
              !(propertyLoanIdProp || propertyLoanModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
