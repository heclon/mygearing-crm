/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { createSale } from "./graphql/mutations";
const client = generateClient();
export default function SaleCreateForm(props) {
  const {
    clearOnSuccess = true,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    saleId: "",
    notes: "",
    soldOnDate: "",
    saleValue: "",
  };
  const [saleId, setSaleId] = React.useState(initialValues.saleId);
  const [notes, setNotes] = React.useState(initialValues.notes);
  const [soldOnDate, setSoldOnDate] = React.useState(initialValues.soldOnDate);
  const [saleValue, setSaleValue] = React.useState(initialValues.saleValue);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    setSaleId(initialValues.saleId);
    setNotes(initialValues.notes);
    setSoldOnDate(initialValues.soldOnDate);
    setSaleValue(initialValues.saleValue);
    setErrors({});
  };
  const validations = {
    saleId: [{ type: "Required" }],
    notes: [],
    soldOnDate: [],
    saleValue: [],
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
          saleId,
          notes,
          soldOnDate,
          saleValue,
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
            query: createSale.replaceAll("__typename", ""),
            variables: {
              input: {
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
          if (clearOnSuccess) {
            resetStateValues();
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "SaleCreateForm")}
      {...rest}
    >
      <TextField
        label="Sale id"
        isRequired={true}
        isReadOnly={false}
        value={saleId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              saleId: value,
              notes,
              soldOnDate,
              saleValue,
            };
            const result = onChange(modelFields);
            value = result?.saleId ?? value;
          }
          if (errors.saleId?.hasError) {
            runValidationTasks("saleId", value);
          }
          setSaleId(value);
        }}
        onBlur={() => runValidationTasks("saleId", saleId)}
        errorMessage={errors.saleId?.errorMessage}
        hasError={errors.saleId?.hasError}
        {...getOverrideProps(overrides, "saleId")}
      ></TextField>
      <TextField
        label="Notes"
        isRequired={false}
        isReadOnly={false}
        value={notes}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              saleId,
              notes: value,
              soldOnDate,
              saleValue,
            };
            const result = onChange(modelFields);
            value = result?.notes ?? value;
          }
          if (errors.notes?.hasError) {
            runValidationTasks("notes", value);
          }
          setNotes(value);
        }}
        onBlur={() => runValidationTasks("notes", notes)}
        errorMessage={errors.notes?.errorMessage}
        hasError={errors.notes?.hasError}
        {...getOverrideProps(overrides, "notes")}
      ></TextField>
      <TextField
        label="Sold on date"
        isRequired={false}
        isReadOnly={false}
        type="date"
        value={soldOnDate}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              saleId,
              notes,
              soldOnDate: value,
              saleValue,
            };
            const result = onChange(modelFields);
            value = result?.soldOnDate ?? value;
          }
          if (errors.soldOnDate?.hasError) {
            runValidationTasks("soldOnDate", value);
          }
          setSoldOnDate(value);
        }}
        onBlur={() => runValidationTasks("soldOnDate", soldOnDate)}
        errorMessage={errors.soldOnDate?.errorMessage}
        hasError={errors.soldOnDate?.hasError}
        {...getOverrideProps(overrides, "soldOnDate")}
      ></TextField>
      <TextField
        label="Sale value"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={saleValue}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              saleId,
              notes,
              soldOnDate,
              saleValue: value,
            };
            const result = onChange(modelFields);
            value = result?.saleValue ?? value;
          }
          if (errors.saleValue?.hasError) {
            runValidationTasks("saleValue", value);
          }
          setSaleValue(value);
        }}
        onBlur={() => runValidationTasks("saleValue", saleValue)}
        errorMessage={errors.saleValue?.errorMessage}
        hasError={errors.saleValue?.hasError}
        {...getOverrideProps(overrides, "saleValue")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Clear"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          {...getOverrideProps(overrides, "ClearButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={Object.values(errors).some((e) => e?.hasError)}
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
