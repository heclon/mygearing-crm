/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getAsset } from "./graphql/queries";
import { updateAsset } from "./graphql/mutations";
const client = generateClient();
export default function AssetUpdateForm(props) {
  const {
    assetId: assetIdProp,
    asset: assetModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    assetId: "",
    type: "",
    description: "",
    value: "",
    notes: "",
    percentageYearlyAppreciation: "",
  };
  const [assetId, setAssetId] = React.useState(initialValues.assetId);
  const [type, setType] = React.useState(initialValues.type);
  const [description, setDescription] = React.useState(
    initialValues.description
  );
  const [value, setValue] = React.useState(initialValues.value);
  const [notes, setNotes] = React.useState(initialValues.notes);
  const [percentageYearlyAppreciation, setPercentageYearlyAppreciation] =
    React.useState(initialValues.percentageYearlyAppreciation);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = assetRecord
      ? { ...initialValues, ...assetRecord }
      : initialValues;
    setAssetId(cleanValues.assetId);
    setType(cleanValues.type);
    setDescription(cleanValues.description);
    setValue(cleanValues.value);
    setNotes(cleanValues.notes);
    setPercentageYearlyAppreciation(cleanValues.percentageYearlyAppreciation);
    setErrors({});
  };
  const [assetRecord, setAssetRecord] = React.useState(assetModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = assetIdProp
        ? (
            await client.graphql({
              query: getAsset.replaceAll("__typename", ""),
              variables: { assetId: assetIdProp },
            })
          )?.data?.getAsset
        : assetModelProp;
      setAssetRecord(record);
    };
    queryData();
  }, [assetIdProp, assetModelProp]);
  React.useEffect(resetStateValues, [assetRecord]);
  const validations = {
    assetId: [{ type: "Required" }],
    type: [{ type: "Required" }],
    description: [],
    value: [{ type: "Required" }],
    notes: [],
    percentageYearlyAppreciation: [],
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
          assetId,
          type,
          description: description ?? null,
          value,
          notes: notes ?? null,
          percentageYearlyAppreciation: percentageYearlyAppreciation ?? null,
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
            query: updateAsset.replaceAll("__typename", ""),
            variables: {
              input: {
                assetId: assetRecord.assetId,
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
      {...getOverrideProps(overrides, "AssetUpdateForm")}
      {...rest}
    >
      <TextField
        label="Asset id"
        isRequired={true}
        isReadOnly={true}
        value={assetId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              assetId: value,
              type,
              description,
              value,
              notes,
              percentageYearlyAppreciation,
            };
            const result = onChange(modelFields);
            value = result?.assetId ?? value;
          }
          if (errors.assetId?.hasError) {
            runValidationTasks("assetId", value);
          }
          setAssetId(value);
        }}
        onBlur={() => runValidationTasks("assetId", assetId)}
        errorMessage={errors.assetId?.errorMessage}
        hasError={errors.assetId?.hasError}
        {...getOverrideProps(overrides, "assetId")}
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
              assetId,
              type: value,
              description,
              value,
              notes,
              percentageYearlyAppreciation,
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
        label="Description"
        isRequired={false}
        isReadOnly={false}
        value={description}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              assetId,
              type,
              description: value,
              value,
              notes,
              percentageYearlyAppreciation,
            };
            const result = onChange(modelFields);
            value = result?.description ?? value;
          }
          if (errors.description?.hasError) {
            runValidationTasks("description", value);
          }
          setDescription(value);
        }}
        onBlur={() => runValidationTasks("description", description)}
        errorMessage={errors.description?.errorMessage}
        hasError={errors.description?.hasError}
        {...getOverrideProps(overrides, "description")}
      ></TextField>
      <TextField
        label="Value"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={value}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              assetId,
              type,
              description,
              value: value,
              notes,
              percentageYearlyAppreciation,
            };
            const result = onChange(modelFields);
            value = result?.value ?? value;
          }
          if (errors.value?.hasError) {
            runValidationTasks("value", value);
          }
          setValue(value);
        }}
        onBlur={() => runValidationTasks("value", value)}
        errorMessage={errors.value?.errorMessage}
        hasError={errors.value?.hasError}
        {...getOverrideProps(overrides, "value")}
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
              assetId,
              type,
              description,
              value,
              notes: value,
              percentageYearlyAppreciation,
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
        label="Percentage yearly appreciation"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={percentageYearlyAppreciation}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              assetId,
              type,
              description,
              value,
              notes,
              percentageYearlyAppreciation: value,
            };
            const result = onChange(modelFields);
            value = result?.percentageYearlyAppreciation ?? value;
          }
          if (errors.percentageYearlyAppreciation?.hasError) {
            runValidationTasks("percentageYearlyAppreciation", value);
          }
          setPercentageYearlyAppreciation(value);
        }}
        onBlur={() =>
          runValidationTasks(
            "percentageYearlyAppreciation",
            percentageYearlyAppreciation
          )
        }
        errorMessage={errors.percentageYearlyAppreciation?.errorMessage}
        hasError={errors.percentageYearlyAppreciation?.hasError}
        {...getOverrideProps(overrides, "percentageYearlyAppreciation")}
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
          isDisabled={!(assetIdProp || assetModelProp)}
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
              !(assetIdProp || assetModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
