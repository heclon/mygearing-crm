/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getLoan } from "./graphql/queries";
import { updateLoan } from "./graphql/mutations";
const client = generateClient();
export default function LoanUpdateForm(props) {
  const {
    loanId: loanIdProp,
    loan: loanModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    loanId: "",
    value: "",
    floatingInterestRate: "",
    fixedInterestRate: "",
    monthlyPayment: "",
    years: "",
    lmi: "",
    type: "",
    fixedInterestRateExpiration: "",
    cashInjection: "",
  };
  const [loanId, setLoanId] = React.useState(initialValues.loanId);
  const [value, setValue] = React.useState(initialValues.value);
  const [floatingInterestRate, setFloatingInterestRate] = React.useState(
    initialValues.floatingInterestRate
  );
  const [fixedInterestRate, setFixedInterestRate] = React.useState(
    initialValues.fixedInterestRate
  );
  const [monthlyPayment, setMonthlyPayment] = React.useState(
    initialValues.monthlyPayment
  );
  const [years, setYears] = React.useState(initialValues.years);
  const [lmi, setLmi] = React.useState(initialValues.lmi);
  const [type, setType] = React.useState(initialValues.type);
  const [fixedInterestRateExpiration, setFixedInterestRateExpiration] =
    React.useState(initialValues.fixedInterestRateExpiration);
  const [cashInjection, setCashInjection] = React.useState(
    initialValues.cashInjection
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = loanRecord
      ? { ...initialValues, ...loanRecord }
      : initialValues;
    setLoanId(cleanValues.loanId);
    setValue(cleanValues.value);
    setFloatingInterestRate(cleanValues.floatingInterestRate);
    setFixedInterestRate(cleanValues.fixedInterestRate);
    setMonthlyPayment(cleanValues.monthlyPayment);
    setYears(cleanValues.years);
    setLmi(cleanValues.lmi);
    setType(cleanValues.type);
    setFixedInterestRateExpiration(cleanValues.fixedInterestRateExpiration);
    setCashInjection(cleanValues.cashInjection);
    setErrors({});
  };
  const [loanRecord, setLoanRecord] = React.useState(loanModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = loanIdProp
        ? (
            await client.graphql({
              query: getLoan.replaceAll("__typename", ""),
              variables: { loanId: loanIdProp },
            })
          )?.data?.getLoan
        : loanModelProp;
      setLoanRecord(record);
    };
    queryData();
  }, [loanIdProp, loanModelProp]);
  React.useEffect(resetStateValues, [loanRecord]);
  const validations = {
    loanId: [{ type: "Required" }],
    value: [{ type: "Required" }],
    floatingInterestRate: [],
    fixedInterestRate: [],
    monthlyPayment: [{ type: "Required" }],
    years: [{ type: "Required" }],
    lmi: [],
    type: [],
    fixedInterestRateExpiration: [],
    cashInjection: [],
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
          loanId,
          value,
          floatingInterestRate: floatingInterestRate ?? null,
          fixedInterestRate: fixedInterestRate ?? null,
          monthlyPayment,
          years,
          lmi: lmi ?? null,
          type: type ?? null,
          fixedInterestRateExpiration: fixedInterestRateExpiration ?? null,
          cashInjection: cashInjection ?? null,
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
            query: updateLoan.replaceAll("__typename", ""),
            variables: {
              input: {
                loanId: loanRecord.loanId,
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
      {...getOverrideProps(overrides, "LoanUpdateForm")}
      {...rest}
    >
      <TextField
        label="Loan id"
        isRequired={true}
        isReadOnly={true}
        value={loanId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              loanId: value,
              value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment,
              years,
              lmi,
              type,
              fixedInterestRateExpiration,
              cashInjection,
            };
            const result = onChange(modelFields);
            value = result?.loanId ?? value;
          }
          if (errors.loanId?.hasError) {
            runValidationTasks("loanId", value);
          }
          setLoanId(value);
        }}
        onBlur={() => runValidationTasks("loanId", loanId)}
        errorMessage={errors.loanId?.errorMessage}
        hasError={errors.loanId?.hasError}
        {...getOverrideProps(overrides, "loanId")}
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
              loanId,
              value: value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment,
              years,
              lmi,
              type,
              fixedInterestRateExpiration,
              cashInjection,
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
        label="Floating interest rate"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={floatingInterestRate}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate: value,
              fixedInterestRate,
              monthlyPayment,
              years,
              lmi,
              type,
              fixedInterestRateExpiration,
              cashInjection,
            };
            const result = onChange(modelFields);
            value = result?.floatingInterestRate ?? value;
          }
          if (errors.floatingInterestRate?.hasError) {
            runValidationTasks("floatingInterestRate", value);
          }
          setFloatingInterestRate(value);
        }}
        onBlur={() =>
          runValidationTasks("floatingInterestRate", floatingInterestRate)
        }
        errorMessage={errors.floatingInterestRate?.errorMessage}
        hasError={errors.floatingInterestRate?.hasError}
        {...getOverrideProps(overrides, "floatingInterestRate")}
      ></TextField>
      <TextField
        label="Fixed interest rate"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={fixedInterestRate}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate,
              fixedInterestRate: value,
              monthlyPayment,
              years,
              lmi,
              type,
              fixedInterestRateExpiration,
              cashInjection,
            };
            const result = onChange(modelFields);
            value = result?.fixedInterestRate ?? value;
          }
          if (errors.fixedInterestRate?.hasError) {
            runValidationTasks("fixedInterestRate", value);
          }
          setFixedInterestRate(value);
        }}
        onBlur={() =>
          runValidationTasks("fixedInterestRate", fixedInterestRate)
        }
        errorMessage={errors.fixedInterestRate?.errorMessage}
        hasError={errors.fixedInterestRate?.hasError}
        {...getOverrideProps(overrides, "fixedInterestRate")}
      ></TextField>
      <TextField
        label="Monthly payment"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={monthlyPayment}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment: value,
              years,
              lmi,
              type,
              fixedInterestRateExpiration,
              cashInjection,
            };
            const result = onChange(modelFields);
            value = result?.monthlyPayment ?? value;
          }
          if (errors.monthlyPayment?.hasError) {
            runValidationTasks("monthlyPayment", value);
          }
          setMonthlyPayment(value);
        }}
        onBlur={() => runValidationTasks("monthlyPayment", monthlyPayment)}
        errorMessage={errors.monthlyPayment?.errorMessage}
        hasError={errors.monthlyPayment?.hasError}
        {...getOverrideProps(overrides, "monthlyPayment")}
      ></TextField>
      <TextField
        label="Years"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={years}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment,
              years: value,
              lmi,
              type,
              fixedInterestRateExpiration,
              cashInjection,
            };
            const result = onChange(modelFields);
            value = result?.years ?? value;
          }
          if (errors.years?.hasError) {
            runValidationTasks("years", value);
          }
          setYears(value);
        }}
        onBlur={() => runValidationTasks("years", years)}
        errorMessage={errors.years?.errorMessage}
        hasError={errors.years?.hasError}
        {...getOverrideProps(overrides, "years")}
      ></TextField>
      <TextField
        label="Lmi"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={lmi}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment,
              years,
              lmi: value,
              type,
              fixedInterestRateExpiration,
              cashInjection,
            };
            const result = onChange(modelFields);
            value = result?.lmi ?? value;
          }
          if (errors.lmi?.hasError) {
            runValidationTasks("lmi", value);
          }
          setLmi(value);
        }}
        onBlur={() => runValidationTasks("lmi", lmi)}
        errorMessage={errors.lmi?.errorMessage}
        hasError={errors.lmi?.hasError}
        {...getOverrideProps(overrides, "lmi")}
      ></TextField>
      <TextField
        label="Type"
        isRequired={false}
        isReadOnly={false}
        value={type}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment,
              years,
              lmi,
              type: value,
              fixedInterestRateExpiration,
              cashInjection,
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
        label="Fixed interest rate expiration"
        isRequired={false}
        isReadOnly={false}
        type="date"
        value={fixedInterestRateExpiration}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment,
              years,
              lmi,
              type,
              fixedInterestRateExpiration: value,
              cashInjection,
            };
            const result = onChange(modelFields);
            value = result?.fixedInterestRateExpiration ?? value;
          }
          if (errors.fixedInterestRateExpiration?.hasError) {
            runValidationTasks("fixedInterestRateExpiration", value);
          }
          setFixedInterestRateExpiration(value);
        }}
        onBlur={() =>
          runValidationTasks(
            "fixedInterestRateExpiration",
            fixedInterestRateExpiration
          )
        }
        errorMessage={errors.fixedInterestRateExpiration?.errorMessage}
        hasError={errors.fixedInterestRateExpiration?.hasError}
        {...getOverrideProps(overrides, "fixedInterestRateExpiration")}
      ></TextField>
      <TextField
        label="Cash injection"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={cashInjection}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanId,
              value,
              floatingInterestRate,
              fixedInterestRate,
              monthlyPayment,
              years,
              lmi,
              type,
              fixedInterestRateExpiration,
              cashInjection: value,
            };
            const result = onChange(modelFields);
            value = result?.cashInjection ?? value;
          }
          if (errors.cashInjection?.hasError) {
            runValidationTasks("cashInjection", value);
          }
          setCashInjection(value);
        }}
        onBlur={() => runValidationTasks("cashInjection", cashInjection)}
        errorMessage={errors.cashInjection?.errorMessage}
        hasError={errors.cashInjection?.hasError}
        {...getOverrideProps(overrides, "cashInjection")}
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
          isDisabled={!(loanIdProp || loanModelProp)}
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
              !(loanIdProp || loanModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
