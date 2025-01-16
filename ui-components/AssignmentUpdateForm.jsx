/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getAssignment } from "./graphql/queries";
import { updateAssignment } from "./graphql/mutations";
const client = generateClient();
export default function AssignmentUpdateForm(props) {
  const {
    assignmentId: assignmentIdProp,
    assignment: assignmentModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    assignmentId: "",
  };
  const [assignmentId, setAssignmentId] = React.useState(
    initialValues.assignmentId
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = assignmentRecord
      ? { ...initialValues, ...assignmentRecord }
      : initialValues;
    setAssignmentId(cleanValues.assignmentId);
    setErrors({});
  };
  const [assignmentRecord, setAssignmentRecord] =
    React.useState(assignmentModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = assignmentIdProp
        ? (
            await client.graphql({
              query: getAssignment.replaceAll("__typename", ""),
              variables: { assignmentId: assignmentIdProp },
            })
          )?.data?.getAssignment
        : assignmentModelProp;
      setAssignmentRecord(record);
    };
    queryData();
  }, [assignmentIdProp, assignmentModelProp]);
  React.useEffect(resetStateValues, [assignmentRecord]);
  const validations = {
    assignmentId: [{ type: "Required" }],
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
          assignmentId,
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
            query: updateAssignment.replaceAll("__typename", ""),
            variables: {
              input: {
                assignmentId: assignmentRecord.assignmentId,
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
      {...getOverrideProps(overrides, "AssignmentUpdateForm")}
      {...rest}
    >
      <TextField
        label="Assignment id"
        isRequired={true}
        isReadOnly={true}
        value={assignmentId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              assignmentId: value,
            };
            const result = onChange(modelFields);
            value = result?.assignmentId ?? value;
          }
          if (errors.assignmentId?.hasError) {
            runValidationTasks("assignmentId", value);
          }
          setAssignmentId(value);
        }}
        onBlur={() => runValidationTasks("assignmentId", assignmentId)}
        errorMessage={errors.assignmentId?.errorMessage}
        hasError={errors.assignmentId?.hasError}
        {...getOverrideProps(overrides, "assignmentId")}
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
          isDisabled={!(assignmentIdProp || assignmentModelProp)}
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
              !(assignmentIdProp || assignmentModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
