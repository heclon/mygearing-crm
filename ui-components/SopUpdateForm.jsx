/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getSop } from "./graphql/queries";
import { updateSop } from "./graphql/mutations";
const client = generateClient();
export default function SopUpdateForm(props) {
  const {
    sopId: sopIdProp,
    sop: sopModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    sopId: "",
    name: "",
    abn: "",
    status: "",
    type: "",
  };
  const [sopId, setSopId] = React.useState(initialValues.sopId);
  const [name, setName] = React.useState(initialValues.name);
  const [abn, setAbn] = React.useState(initialValues.abn);
  const [status, setStatus] = React.useState(initialValues.status);
  const [type, setType] = React.useState(initialValues.type);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = sopRecord
      ? { ...initialValues, ...sopRecord }
      : initialValues;
    setSopId(cleanValues.sopId);
    setName(cleanValues.name);
    setAbn(cleanValues.abn);
    setStatus(cleanValues.status);
    setType(cleanValues.type);
    setErrors({});
  };
  const [sopRecord, setSopRecord] = React.useState(sopModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = sopIdProp
        ? (
            await client.graphql({
              query: getSop.replaceAll("__typename", ""),
              variables: { sopId: sopIdProp },
            })
          )?.data?.getSop
        : sopModelProp;
      setSopRecord(record);
    };
    queryData();
  }, [sopIdProp, sopModelProp]);
  React.useEffect(resetStateValues, [sopRecord]);
  const validations = {
    sopId: [{ type: "Required" }],
    name: [{ type: "Required" }],
    abn: [{ type: "Required" }],
    status: [{ type: "Required" }],
    type: [{ type: "Required" }],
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
          sopId,
          name,
          abn,
          status,
          type,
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
            query: updateSop.replaceAll("__typename", ""),
            variables: {
              input: {
                sopId: sopRecord.sopId,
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
      {...getOverrideProps(overrides, "SopUpdateForm")}
      {...rest}
    >
      <TextField
        label="Sop id"
        isRequired={true}
        isReadOnly={true}
        value={sopId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sopId: value,
              name,
              abn,
              status,
              type,
            };
            const result = onChange(modelFields);
            value = result?.sopId ?? value;
          }
          if (errors.sopId?.hasError) {
            runValidationTasks("sopId", value);
          }
          setSopId(value);
        }}
        onBlur={() => runValidationTasks("sopId", sopId)}
        errorMessage={errors.sopId?.errorMessage}
        hasError={errors.sopId?.hasError}
        {...getOverrideProps(overrides, "sopId")}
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
              sopId,
              name: value,
              abn,
              status,
              type,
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
              sopId,
              name,
              abn: value,
              status,
              type,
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
              sopId,
              name,
              abn,
              status: value,
              type,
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
              sopId,
              name,
              abn,
              status,
              type: value,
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
          isDisabled={!(sopIdProp || sopModelProp)}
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
              !(sopIdProp || sopModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
