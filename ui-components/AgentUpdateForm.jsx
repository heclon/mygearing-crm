/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getAgent } from "./graphql/queries";
import { updateAgent } from "./graphql/mutations";
const client = generateClient();
export default function AgentUpdateForm(props) {
  const {
    agentId: agentIdProp,
    agent: agentModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    agentId: "",
    fullName: "",
    phone: "",
    mobile: "",
    email: "",
    photo: "",
  };
  const [agentId, setAgentId] = React.useState(initialValues.agentId);
  const [fullName, setFullName] = React.useState(initialValues.fullName);
  const [phone, setPhone] = React.useState(initialValues.phone);
  const [mobile, setMobile] = React.useState(initialValues.mobile);
  const [email, setEmail] = React.useState(initialValues.email);
  const [photo, setPhoto] = React.useState(initialValues.photo);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = agentRecord
      ? { ...initialValues, ...agentRecord }
      : initialValues;
    setAgentId(cleanValues.agentId);
    setFullName(cleanValues.fullName);
    setPhone(cleanValues.phone);
    setMobile(cleanValues.mobile);
    setEmail(cleanValues.email);
    setPhoto(cleanValues.photo);
    setErrors({});
  };
  const [agentRecord, setAgentRecord] = React.useState(agentModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = agentIdProp
        ? (
            await client.graphql({
              query: getAgent.replaceAll("__typename", ""),
              variables: { agentId: agentIdProp },
            })
          )?.data?.getAgent
        : agentModelProp;
      setAgentRecord(record);
    };
    queryData();
  }, [agentIdProp, agentModelProp]);
  React.useEffect(resetStateValues, [agentRecord]);
  const validations = {
    agentId: [{ type: "Required" }],
    fullName: [{ type: "Required" }],
    phone: [],
    mobile: [],
    email: [{ type: "Required" }],
    photo: [],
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
          agentId,
          fullName,
          phone: phone ?? null,
          mobile: mobile ?? null,
          email,
          photo: photo ?? null,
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
            query: updateAgent.replaceAll("__typename", ""),
            variables: {
              input: {
                agentId: agentRecord.agentId,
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
      {...getOverrideProps(overrides, "AgentUpdateForm")}
      {...rest}
    >
      <TextField
        label="Agent id"
        isRequired={true}
        isReadOnly={true}
        value={agentId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agentId: value,
              fullName,
              phone,
              mobile,
              email,
              photo,
            };
            const result = onChange(modelFields);
            value = result?.agentId ?? value;
          }
          if (errors.agentId?.hasError) {
            runValidationTasks("agentId", value);
          }
          setAgentId(value);
        }}
        onBlur={() => runValidationTasks("agentId", agentId)}
        errorMessage={errors.agentId?.errorMessage}
        hasError={errors.agentId?.hasError}
        {...getOverrideProps(overrides, "agentId")}
      ></TextField>
      <TextField
        label="Full name"
        isRequired={true}
        isReadOnly={false}
        value={fullName}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agentId,
              fullName: value,
              phone,
              mobile,
              email,
              photo,
            };
            const result = onChange(modelFields);
            value = result?.fullName ?? value;
          }
          if (errors.fullName?.hasError) {
            runValidationTasks("fullName", value);
          }
          setFullName(value);
        }}
        onBlur={() => runValidationTasks("fullName", fullName)}
        errorMessage={errors.fullName?.errorMessage}
        hasError={errors.fullName?.hasError}
        {...getOverrideProps(overrides, "fullName")}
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
              agentId,
              fullName,
              phone: value,
              mobile,
              email,
              photo,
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
              agentId,
              fullName,
              phone,
              mobile: value,
              email,
              photo,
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
        isRequired={true}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agentId,
              fullName,
              phone,
              mobile,
              email: value,
              photo,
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
        label="Photo"
        isRequired={false}
        isReadOnly={false}
        value={photo}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agentId,
              fullName,
              phone,
              mobile,
              email,
              photo: value,
            };
            const result = onChange(modelFields);
            value = result?.photo ?? value;
          }
          if (errors.photo?.hasError) {
            runValidationTasks("photo", value);
          }
          setPhoto(value);
        }}
        onBlur={() => runValidationTasks("photo", photo)}
        errorMessage={errors.photo?.errorMessage}
        hasError={errors.photo?.hasError}
        {...getOverrideProps(overrides, "photo")}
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
          isDisabled={!(agentIdProp || agentModelProp)}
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
              !(agentIdProp || agentModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
