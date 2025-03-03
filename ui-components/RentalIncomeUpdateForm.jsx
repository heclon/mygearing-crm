/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getRentalIncome } from "./graphql/queries";
import { updateRentalIncome } from "./graphql/mutations";
const client = generateClient();
export default function RentalIncomeUpdateForm(props) {
  const {
    rentalIncomeId: rentalIncomeIdProp,
    rentalIncome: rentalIncomeModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    rentalIncomeId: "",
    grossIncome: "",
    netIncome: "",
    fee: "",
  };
  const [rentalIncomeId, setRentalIncomeId] = React.useState(
    initialValues.rentalIncomeId
  );
  const [grossIncome, setGrossIncome] = React.useState(
    initialValues.grossIncome
  );
  const [netIncome, setNetIncome] = React.useState(initialValues.netIncome);
  const [fee, setFee] = React.useState(initialValues.fee);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = rentalIncomeRecord
      ? { ...initialValues, ...rentalIncomeRecord }
      : initialValues;
    setRentalIncomeId(cleanValues.rentalIncomeId);
    setGrossIncome(cleanValues.grossIncome);
    setNetIncome(cleanValues.netIncome);
    setFee(cleanValues.fee);
    setErrors({});
  };
  const [rentalIncomeRecord, setRentalIncomeRecord] = React.useState(
    rentalIncomeModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = rentalIncomeIdProp
        ? (
            await client.graphql({
              query: getRentalIncome.replaceAll("__typename", ""),
              variables: { rentalIncomeId: rentalIncomeIdProp },
            })
          )?.data?.getRentalIncome
        : rentalIncomeModelProp;
      setRentalIncomeRecord(record);
    };
    queryData();
  }, [rentalIncomeIdProp, rentalIncomeModelProp]);
  React.useEffect(resetStateValues, [rentalIncomeRecord]);
  const validations = {
    rentalIncomeId: [{ type: "Required" }],
    grossIncome: [],
    netIncome: [],
    fee: [],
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
          rentalIncomeId,
          grossIncome: grossIncome ?? null,
          netIncome: netIncome ?? null,
          fee: fee ?? null,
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
            query: updateRentalIncome.replaceAll("__typename", ""),
            variables: {
              input: {
                rentalIncomeId: rentalIncomeRecord.rentalIncomeId,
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
      {...getOverrideProps(overrides, "RentalIncomeUpdateForm")}
      {...rest}
    >
      <TextField
        label="Rental income id"
        isRequired={true}
        isReadOnly={true}
        value={rentalIncomeId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rentalIncomeId: value,
              grossIncome,
              netIncome,
              fee,
            };
            const result = onChange(modelFields);
            value = result?.rentalIncomeId ?? value;
          }
          if (errors.rentalIncomeId?.hasError) {
            runValidationTasks("rentalIncomeId", value);
          }
          setRentalIncomeId(value);
        }}
        onBlur={() => runValidationTasks("rentalIncomeId", rentalIncomeId)}
        errorMessage={errors.rentalIncomeId?.errorMessage}
        hasError={errors.rentalIncomeId?.hasError}
        {...getOverrideProps(overrides, "rentalIncomeId")}
      ></TextField>
      <TextField
        label="Gross income"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={grossIncome}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              rentalIncomeId,
              grossIncome: value,
              netIncome,
              fee,
            };
            const result = onChange(modelFields);
            value = result?.grossIncome ?? value;
          }
          if (errors.grossIncome?.hasError) {
            runValidationTasks("grossIncome", value);
          }
          setGrossIncome(value);
        }}
        onBlur={() => runValidationTasks("grossIncome", grossIncome)}
        errorMessage={errors.grossIncome?.errorMessage}
        hasError={errors.grossIncome?.hasError}
        {...getOverrideProps(overrides, "grossIncome")}
      ></TextField>
      <TextField
        label="Net income"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={netIncome}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              rentalIncomeId,
              grossIncome,
              netIncome: value,
              fee,
            };
            const result = onChange(modelFields);
            value = result?.netIncome ?? value;
          }
          if (errors.netIncome?.hasError) {
            runValidationTasks("netIncome", value);
          }
          setNetIncome(value);
        }}
        onBlur={() => runValidationTasks("netIncome", netIncome)}
        errorMessage={errors.netIncome?.errorMessage}
        hasError={errors.netIncome?.hasError}
        {...getOverrideProps(overrides, "netIncome")}
      ></TextField>
      <TextField
        label="Fee"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={fee}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              rentalIncomeId,
              grossIncome,
              netIncome,
              fee: value,
            };
            const result = onChange(modelFields);
            value = result?.fee ?? value;
          }
          if (errors.fee?.hasError) {
            runValidationTasks("fee", value);
          }
          setFee(value);
        }}
        onBlur={() => runValidationTasks("fee", fee)}
        errorMessage={errors.fee?.errorMessage}
        hasError={errors.fee?.hasError}
        {...getOverrideProps(overrides, "fee")}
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
          isDisabled={!(rentalIncomeIdProp || rentalIncomeModelProp)}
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
              !(rentalIncomeIdProp || rentalIncomeModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
