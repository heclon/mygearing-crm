/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getPropertyReport } from "./graphql/queries";
import { updatePropertyReport } from "./graphql/mutations";
const client = generateClient();
export default function PropertyReportUpdateForm(props) {
  const {
    propertyReportId: propertyReportIdProp,
    propertyReport: propertyReportModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    propertyReportId: "",
  };
  const [propertyReportId, setPropertyReportId] = React.useState(
    initialValues.propertyReportId
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = propertyReportRecord
      ? { ...initialValues, ...propertyReportRecord }
      : initialValues;
    setPropertyReportId(cleanValues.propertyReportId);
    setErrors({});
  };
  const [propertyReportRecord, setPropertyReportRecord] = React.useState(
    propertyReportModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = propertyReportIdProp
        ? (
            await client.graphql({
              query: getPropertyReport.replaceAll("__typename", ""),
              variables: { propertyReportId: propertyReportIdProp },
            })
          )?.data?.getPropertyReport
        : propertyReportModelProp;
      setPropertyReportRecord(record);
    };
    queryData();
  }, [propertyReportIdProp, propertyReportModelProp]);
  React.useEffect(resetStateValues, [propertyReportRecord]);
  const validations = {
    propertyReportId: [{ type: "Required" }],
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
          propertyReportId,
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
            query: updatePropertyReport.replaceAll("__typename", ""),
            variables: {
              input: {
                propertyReportId: propertyReportRecord.propertyReportId,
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
      {...getOverrideProps(overrides, "PropertyReportUpdateForm")}
      {...rest}
    >
      <TextField
        label="Property report id"
        isRequired={true}
        isReadOnly={true}
        value={propertyReportId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              propertyReportId: value,
            };
            const result = onChange(modelFields);
            value = result?.propertyReportId ?? value;
          }
          if (errors.propertyReportId?.hasError) {
            runValidationTasks("propertyReportId", value);
          }
          setPropertyReportId(value);
        }}
        onBlur={() => runValidationTasks("propertyReportId", propertyReportId)}
        errorMessage={errors.propertyReportId?.errorMessage}
        hasError={errors.propertyReportId?.hasError}
        {...getOverrideProps(overrides, "propertyReportId")}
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
          isDisabled={!(propertyReportIdProp || propertyReportModelProp)}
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
              !(propertyReportIdProp || propertyReportModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
