/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getLegalEntity } from "./graphql/queries";
import { updateLegalEntity } from "./graphql/mutations";
const client = generateClient();
export default function LegalEntityUpdateForm(props) {
  const {
    legalEntityId: legalEntityIdProp,
    legalEntity: legalEntityModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    legalEntityId: "",
    name: "",
    abn: "",
    status: "",
    type: "",
    phone: "",
    mobile: "",
    email: "",
  };
  const [legalEntityId, setLegalEntityId] = React.useState(
    initialValues.legalEntityId
  );
  const [name, setName] = React.useState(initialValues.name);
  const [abn, setAbn] = React.useState(initialValues.abn);
  const [status, setStatus] = React.useState(initialValues.status);
  const [type, setType] = React.useState(initialValues.type);
  const [phone, setPhone] = React.useState(initialValues.phone);
  const [mobile, setMobile] = React.useState(initialValues.mobile);
  const [email, setEmail] = React.useState(initialValues.email);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = legalEntityRecord
      ? { ...initialValues, ...legalEntityRecord }
      : initialValues;
    setLegalEntityId(cleanValues.legalEntityId);
    setName(cleanValues.name);
    setAbn(cleanValues.abn);
    setStatus(cleanValues.status);
    setType(cleanValues.type);
    setPhone(cleanValues.phone);
    setMobile(cleanValues.mobile);
    setEmail(cleanValues.email);
    setErrors({});
  };
  const [legalEntityRecord, setLegalEntityRecord] =
    React.useState(legalEntityModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = legalEntityIdProp
        ? (
            await client.graphql({
              query: getLegalEntity.replaceAll("__typename", ""),
              variables: { legalEntityId: legalEntityIdProp },
            })
          )?.data?.getLegalEntity
        : legalEntityModelProp;
      setLegalEntityRecord(record);
    };
    queryData();
  }, [legalEntityIdProp, legalEntityModelProp]);
  React.useEffect(resetStateValues, [legalEntityRecord]);
  const validations = {
    legalEntityId: [{ type: "Required" }],
    name: [{ type: "Required" }],
    abn: [{ type: "Required" }],
    status: [{ type: "Required" }],
    type: [{ type: "Required" }],
    phone: [],
    mobile: [],
    email: [],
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
          legalEntityId,
          name,
          abn,
          status,
          type,
          phone: phone ?? null,
          mobile: mobile ?? null,
          email: email ?? null,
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
            query: updateLegalEntity.replaceAll("__typename", ""),
            variables: {
              input: {
                legalEntityId: legalEntityRecord.legalEntityId,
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
      {...getOverrideProps(overrides, "LegalEntityUpdateForm")}
      {...rest}
    >
      <TextField
        label="Legal entity id"
        isRequired={true}
        isReadOnly={true}
        value={legalEntityId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId: value,
              name,
              abn,
              status,
              type,
              phone,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.legalEntityId ?? value;
          }
          if (errors.legalEntityId?.hasError) {
            runValidationTasks("legalEntityId", value);
          }
          setLegalEntityId(value);
        }}
        onBlur={() => runValidationTasks("legalEntityId", legalEntityId)}
        errorMessage={errors.legalEntityId?.errorMessage}
        hasError={errors.legalEntityId?.hasError}
        {...getOverrideProps(overrides, "legalEntityId")}
      ></TextField>
      <TextField
        label="Name"
        isRequired={true}
        isReadOnly={false}
        value={name}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId,
              name: value,
              abn,
              status,
              type,
              phone,
              mobile,
              email,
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
      ></TextField>
      <TextField
        label="Abn"
        isRequired={true}
        isReadOnly={false}
        value={abn}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId,
              name,
              abn: value,
              status,
              type,
              phone,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.abn ?? value;
          }
          if (errors.abn?.hasError) {
            runValidationTasks("abn", value);
          }
          setAbn(value);
        }}
        onBlur={() => runValidationTasks("abn", abn)}
        errorMessage={errors.abn?.errorMessage}
        hasError={errors.abn?.hasError}
        {...getOverrideProps(overrides, "abn")}
      ></TextField>
      <TextField
        label="Status"
        isRequired={true}
        isReadOnly={false}
        value={status}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId,
              name,
              abn,
              status: value,
              type,
              phone,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.status ?? value;
          }
          if (errors.status?.hasError) {
            runValidationTasks("status", value);
          }
          setStatus(value);
        }}
        onBlur={() => runValidationTasks("status", status)}
        errorMessage={errors.status?.errorMessage}
        hasError={errors.status?.hasError}
        {...getOverrideProps(overrides, "status")}
      ></TextField>
      <TextField
        label="Type"
        isRequired={true}
        isReadOnly={false}
        value={type}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId,
              name,
              abn,
              status,
              type: value,
              phone,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.type ?? value;
          }
          if (errors.type?.hasError) {
            runValidationTasks("type", value);
          }
          setType(value);
        }}
        onBlur={() => runValidationTasks("type", type)}
        errorMessage={errors.type?.errorMessage}
        hasError={errors.type?.hasError}
        {...getOverrideProps(overrides, "type")}
      ></TextField>
      <TextField
        label="Phone"
        isRequired={false}
        isReadOnly={false}
        value={phone}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId,
              name,
              abn,
              status,
              type,
              phone: value,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.phone ?? value;
          }
          if (errors.phone?.hasError) {
            runValidationTasks("phone", value);
          }
          setPhone(value);
        }}
        onBlur={() => runValidationTasks("phone", phone)}
        errorMessage={errors.phone?.errorMessage}
        hasError={errors.phone?.hasError}
        {...getOverrideProps(overrides, "phone")}
      ></TextField>
      <TextField
        label="Mobile"
        isRequired={false}
        isReadOnly={false}
        value={mobile}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId,
              name,
              abn,
              status,
              type,
              phone,
              mobile: value,
              email,
            };
            const result = onChange(modelFields);
            value = result?.mobile ?? value;
          }
          if (errors.mobile?.hasError) {
            runValidationTasks("mobile", value);
          }
          setMobile(value);
        }}
        onBlur={() => runValidationTasks("mobile", mobile)}
        errorMessage={errors.mobile?.errorMessage}
        hasError={errors.mobile?.hasError}
        {...getOverrideProps(overrides, "mobile")}
      ></TextField>
      <TextField
        label="Email"
        isRequired={false}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              legalEntityId,
              name,
              abn,
              status,
              type,
              phone,
              mobile,
              email: value,
            };
            const result = onChange(modelFields);
            value = result?.email ?? value;
          }
          if (errors.email?.hasError) {
            runValidationTasks("email", value);
          }
          setEmail(value);
        }}
        onBlur={() => runValidationTasks("email", email)}
        errorMessage={errors.email?.errorMessage}
        hasError={errors.email?.hasError}
        {...getOverrideProps(overrides, "email")}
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
          isDisabled={!(legalEntityIdProp || legalEntityModelProp)}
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
              !(legalEntityIdProp || legalEntityModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
