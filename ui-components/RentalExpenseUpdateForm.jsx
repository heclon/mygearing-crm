/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getRentalExpense } from "./graphql/queries";
import { updateRentalExpense } from "./graphql/mutations";
const client = generateClient();
export default function RentalExpenseUpdateForm(props) {
  const {
    rentalExpenseId: rentalExpenseIdProp,
    rentalExpense: rentalExpenseModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    rentalExpenseId: "",
    expense: "",
    amount: "",
    frequency: "",
  };
  const [rentalExpenseId, setRentalExpenseId] = React.useState(
    initialValues.rentalExpenseId
  );
  const [expense, setExpense] = React.useState(initialValues.expense);
  const [amount, setAmount] = React.useState(initialValues.amount);
  const [frequency, setFrequency] = React.useState(initialValues.frequency);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = rentalExpenseRecord
      ? { ...initialValues, ...rentalExpenseRecord }
      : initialValues;
    setRentalExpenseId(cleanValues.rentalExpenseId);
    setExpense(cleanValues.expense);
    setAmount(cleanValues.amount);
    setFrequency(cleanValues.frequency);
    setErrors({});
  };
  const [rentalExpenseRecord, setRentalExpenseRecord] = React.useState(
    rentalExpenseModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = rentalExpenseIdProp
        ? (
            await client.graphql({
              query: getRentalExpense.replaceAll("__typename", ""),
              variables: { rentalExpenseId: rentalExpenseIdProp },
            })
          )?.data?.getRentalExpense
        : rentalExpenseModelProp;
      setRentalExpenseRecord(record);
    };
    queryData();
  }, [rentalExpenseIdProp, rentalExpenseModelProp]);
  React.useEffect(resetStateValues, [rentalExpenseRecord]);
  const validations = {
    rentalExpenseId: [{ type: "Required" }],
    expense: [],
    amount: [],
    frequency: [],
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
          rentalExpenseId,
          expense: expense ?? null,
          amount: amount ?? null,
          frequency: frequency ?? null,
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
            query: updateRentalExpense.replaceAll("__typename", ""),
            variables: {
              input: {
                rentalExpenseId: rentalExpenseRecord.rentalExpenseId,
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
      {...getOverrideProps(overrides, "RentalExpenseUpdateForm")}
      {...rest}
    >
      <TextField
        label="Rental expense id"
        isRequired={true}
        isReadOnly={true}
        value={rentalExpenseId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rentalExpenseId: value,
              expense,
              amount,
              frequency,
            };
            const result = onChange(modelFields);
            value = result?.rentalExpenseId ?? value;
          }
          if (errors.rentalExpenseId?.hasError) {
            runValidationTasks("rentalExpenseId", value);
          }
          setRentalExpenseId(value);
        }}
        onBlur={() => runValidationTasks("rentalExpenseId", rentalExpenseId)}
        errorMessage={errors.rentalExpenseId?.errorMessage}
        hasError={errors.rentalExpenseId?.hasError}
        {...getOverrideProps(overrides, "rentalExpenseId")}
      ></TextField>
      <TextField
        label="Expense"
        isRequired={false}
        isReadOnly={false}
        value={expense}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rentalExpenseId,
              expense: value,
              amount,
              frequency,
            };
            const result = onChange(modelFields);
            value = result?.expense ?? value;
          }
          if (errors.expense?.hasError) {
            runValidationTasks("expense", value);
          }
          setExpense(value);
        }}
        onBlur={() => runValidationTasks("expense", expense)}
        errorMessage={errors.expense?.errorMessage}
        hasError={errors.expense?.hasError}
        {...getOverrideProps(overrides, "expense")}
      ></TextField>
      <TextField
        label="Amount"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={amount}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              rentalExpenseId,
              expense,
              amount: value,
              frequency,
            };
            const result = onChange(modelFields);
            value = result?.amount ?? value;
          }
          if (errors.amount?.hasError) {
            runValidationTasks("amount", value);
          }
          setAmount(value);
        }}
        onBlur={() => runValidationTasks("amount", amount)}
        errorMessage={errors.amount?.errorMessage}
        hasError={errors.amount?.hasError}
        {...getOverrideProps(overrides, "amount")}
      ></TextField>
      <TextField
        label="Frequency"
        isRequired={false}
        isReadOnly={false}
        value={frequency}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rentalExpenseId,
              expense,
              amount,
              frequency: value,
            };
            const result = onChange(modelFields);
            value = result?.frequency ?? value;
          }
          if (errors.frequency?.hasError) {
            runValidationTasks("frequency", value);
          }
          setFrequency(value);
        }}
        onBlur={() => runValidationTasks("frequency", frequency)}
        errorMessage={errors.frequency?.errorMessage}
        hasError={errors.frequency?.hasError}
        {...getOverrideProps(overrides, "frequency")}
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
          isDisabled={!(rentalExpenseIdProp || rentalExpenseModelProp)}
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
              !(rentalExpenseIdProp || rentalExpenseModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
