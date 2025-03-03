/* eslint-disable */
"use client";
import * as React from "react";
import {
  Button,
  Flex,
  Grid,
  SwitchField,
  TextField,
} from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getPaymentHistory } from "./graphql/queries";
import { updatePaymentHistory } from "./graphql/mutations";
const client = generateClient();
export default function PaymentHistoryUpdateForm(props) {
  const {
    paymentHistoryId: paymentHistoryIdProp,
    paymentHistory: paymentHistoryModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    paymentHistoryId: "",
    date: "",
    amount: "",
    paid: false,
  };
  const [paymentHistoryId, setPaymentHistoryId] = React.useState(
    initialValues.paymentHistoryId
  );
  const [date, setDate] = React.useState(initialValues.date);
  const [amount, setAmount] = React.useState(initialValues.amount);
  const [paid, setPaid] = React.useState(initialValues.paid);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = paymentHistoryRecord
      ? { ...initialValues, ...paymentHistoryRecord }
      : initialValues;
    setPaymentHistoryId(cleanValues.paymentHistoryId);
    setDate(cleanValues.date);
    setAmount(cleanValues.amount);
    setPaid(cleanValues.paid);
    setErrors({});
  };
  const [paymentHistoryRecord, setPaymentHistoryRecord] = React.useState(
    paymentHistoryModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = paymentHistoryIdProp
        ? (
            await client.graphql({
              query: getPaymentHistory.replaceAll("__typename", ""),
              variables: { paymentHistoryId: paymentHistoryIdProp },
            })
          )?.data?.getPaymentHistory
        : paymentHistoryModelProp;
      setPaymentHistoryRecord(record);
    };
    queryData();
  }, [paymentHistoryIdProp, paymentHistoryModelProp]);
  React.useEffect(resetStateValues, [paymentHistoryRecord]);
  const validations = {
    paymentHistoryId: [{ type: "Required" }],
    date: [{ type: "Required" }],
    amount: [{ type: "Required" }],
    paid: [{ type: "Required" }],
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
          paymentHistoryId,
          date,
          amount,
          paid,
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
            query: updatePaymentHistory.replaceAll("__typename", ""),
            variables: {
              input: {
                paymentHistoryId: paymentHistoryRecord.paymentHistoryId,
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
      {...getOverrideProps(overrides, "PaymentHistoryUpdateForm")}
      {...rest}
    >
      <TextField
        label="Payment history id"
        isRequired={true}
        isReadOnly={true}
        value={paymentHistoryId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              paymentHistoryId: value,
              date,
              amount,
              paid,
            };
            const result = onChange(modelFields);
            value = result?.paymentHistoryId ?? value;
          }
          if (errors.paymentHistoryId?.hasError) {
            runValidationTasks("paymentHistoryId", value);
          }
          setPaymentHistoryId(value);
        }}
        onBlur={() => runValidationTasks("paymentHistoryId", paymentHistoryId)}
        errorMessage={errors.paymentHistoryId?.errorMessage}
        hasError={errors.paymentHistoryId?.hasError}
        {...getOverrideProps(overrides, "paymentHistoryId")}
      ></TextField>
      <TextField
        label="Date"
        isRequired={true}
        isReadOnly={false}
        type="date"
        value={date}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              paymentHistoryId,
              date: value,
              amount,
              paid,
            };
            const result = onChange(modelFields);
            value = result?.date ?? value;
          }
          if (errors.date?.hasError) {
            runValidationTasks("date", value);
          }
          setDate(value);
        }}
        onBlur={() => runValidationTasks("date", date)}
        errorMessage={errors.date?.errorMessage}
        hasError={errors.date?.hasError}
        {...getOverrideProps(overrides, "date")}
      ></TextField>
      <TextField
        label="Amount"
        isRequired={true}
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
              paymentHistoryId,
              date,
              amount: value,
              paid,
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
      <SwitchField
        label="Paid"
        defaultChecked={false}
        isDisabled={false}
        isChecked={paid}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              paymentHistoryId,
              date,
              amount,
              paid: value,
            };
            const result = onChange(modelFields);
            value = result?.paid ?? value;
          }
          if (errors.paid?.hasError) {
            runValidationTasks("paid", value);
          }
          setPaid(value);
        }}
        onBlur={() => runValidationTasks("paid", paid)}
        errorMessage={errors.paid?.errorMessage}
        hasError={errors.paid?.hasError}
        {...getOverrideProps(overrides, "paid")}
      ></SwitchField>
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
          isDisabled={!(paymentHistoryIdProp || paymentHistoryModelProp)}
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
              !(paymentHistoryIdProp || paymentHistoryModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
