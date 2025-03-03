/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getDeveloper } from "./graphql/queries";
import { updateDeveloper } from "./graphql/mutations";
const client = generateClient();
export default function DeveloperUpdateForm(props) {
  const {
    developerId: developerIdProp,
    developer: developerModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    developerId: "",
    accountId: "",
    name: "",
    phone: "",
    email: "",
    website: "",
  };
  const [developerId, setDeveloperId] = React.useState(
    initialValues.developerId
  );
  const [accountId, setAccountId] = React.useState(initialValues.accountId);
  const [name, setName] = React.useState(initialValues.name);
  const [phone, setPhone] = React.useState(initialValues.phone);
  const [email, setEmail] = React.useState(initialValues.email);
  const [website, setWebsite] = React.useState(initialValues.website);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = developerRecord
      ? { ...initialValues, ...developerRecord }
      : initialValues;
    setDeveloperId(cleanValues.developerId);
    setAccountId(cleanValues.accountId);
    setName(cleanValues.name);
    setPhone(cleanValues.phone);
    setEmail(cleanValues.email);
    setWebsite(cleanValues.website);
    setErrors({});
  };
  const [developerRecord, setDeveloperRecord] =
    React.useState(developerModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = developerIdProp
        ? (
            await client.graphql({
              query: getDeveloper.replaceAll("__typename", ""),
              variables: { developerId: developerIdProp },
            })
          )?.data?.getDeveloper
        : developerModelProp;
      setDeveloperRecord(record);
    };
    queryData();
  }, [developerIdProp, developerModelProp]);
  React.useEffect(resetStateValues, [developerRecord]);
  const validations = {
    developerId: [{ type: "Required" }],
    accountId: [],
    name: [],
    phone: [],
    email: [],
    website: [],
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
          developerId,
          accountId: accountId ?? null,
          name: name ?? null,
          phone: phone ?? null,
          email: email ?? null,
          website: website ?? null,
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
            query: updateDeveloper.replaceAll("__typename", ""),
            variables: {
              input: {
                developerId: developerRecord.developerId,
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
      {...getOverrideProps(overrides, "DeveloperUpdateForm")}
      {...rest}
    >
      <TextField
        label="Developer id"
        isRequired={true}
        isReadOnly={true}
        value={developerId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              developerId: value,
              accountId,
              name,
              phone,
              email,
              website,
            };
            const result = onChange(modelFields);
            value = result?.developerId ?? value;
          }
          if (errors.developerId?.hasError) {
            runValidationTasks("developerId", value);
          }
          setDeveloperId(value);
        }}
        onBlur={() => runValidationTasks("developerId", developerId)}
        errorMessage={errors.developerId?.errorMessage}
        hasError={errors.developerId?.hasError}
        {...getOverrideProps(overrides, "developerId")}
      ></TextField>
      <TextField
        label="Account id"
        isRequired={false}
        isReadOnly={false}
        value={accountId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              developerId,
              accountId: value,
              name,
              phone,
              email,
              website,
            };
            const result = onChange(modelFields);
            value = result?.accountId ?? value;
          }
          if (errors.accountId?.hasError) {
            runValidationTasks("accountId", value);
          }
          setAccountId(value);
        }}
        onBlur={() => runValidationTasks("accountId", accountId)}
        errorMessage={errors.accountId?.errorMessage}
        hasError={errors.accountId?.hasError}
        {...getOverrideProps(overrides, "accountId")}
      ></TextField>
      <TextField
        label="Name"
        isRequired={false}
        isReadOnly={false}
        value={name}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              developerId,
              accountId,
              name: value,
              phone,
              email,
              website,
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
        label="Phone"
        isRequired={false}
        isReadOnly={false}
        value={phone}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              developerId,
              accountId,
              name,
              phone: value,
              email,
              website,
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
        label="Email"
        isRequired={false}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              developerId,
              accountId,
              name,
              phone,
              email: value,
              website,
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
      <TextField
        label="Website"
        isRequired={false}
        isReadOnly={false}
        value={website}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              developerId,
              accountId,
              name,
              phone,
              email,
              website: value,
            };
            const result = onChange(modelFields);
            value = result?.website ?? value;
          }
          if (errors.website?.hasError) {
            runValidationTasks("website", value);
          }
          setWebsite(value);
        }}
        onBlur={() => runValidationTasks("website", website)}
        errorMessage={errors.website?.errorMessage}
        hasError={errors.website?.hasError}
        {...getOverrideProps(overrides, "website")}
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
          isDisabled={!(developerIdProp || developerModelProp)}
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
              !(developerIdProp || developerModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
