/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getLoanRepayment } from "./graphql/queries";
import { updateLoanRepayment } from "./graphql/mutations";
const client = generateClient();
export default function LoanRepaymentUpdateForm(props) {
  const {
    loanRepaymentId: loanRepaymentIdProp,
    loanRepayment: loanRepaymentModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    loanRepaymentId: "",
    interestOnly: "",
    principalPlusInterest: "",
    monthlyPayment: "",
    interest: "",
  };
  const [loanRepaymentId, setLoanRepaymentId] = React.useState(
    initialValues.loanRepaymentId
  );
  const [interestOnly, setInterestOnly] = React.useState(
    initialValues.interestOnly
  );
  const [principalPlusInterest, setPrincipalPlusInterest] = React.useState(
    initialValues.principalPlusInterest
  );
  const [monthlyPayment, setMonthlyPayment] = React.useState(
    initialValues.monthlyPayment
  );
  const [interest, setInterest] = React.useState(initialValues.interest);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = loanRepaymentRecord
      ? { ...initialValues, ...loanRepaymentRecord }
      : initialValues;
    setLoanRepaymentId(cleanValues.loanRepaymentId);
    setInterestOnly(cleanValues.interestOnly);
    setPrincipalPlusInterest(cleanValues.principalPlusInterest);
    setMonthlyPayment(cleanValues.monthlyPayment);
    setInterest(cleanValues.interest);
    setErrors({});
  };
  const [loanRepaymentRecord, setLoanRepaymentRecord] = React.useState(
    loanRepaymentModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = loanRepaymentIdProp
        ? (
            await client.graphql({
              query: getLoanRepayment.replaceAll("__typename", ""),
              variables: { loanRepaymentId: loanRepaymentIdProp },
            })
          )?.data?.getLoanRepayment
        : loanRepaymentModelProp;
      setLoanRepaymentRecord(record);
    };
    queryData();
  }, [loanRepaymentIdProp, loanRepaymentModelProp]);
  React.useEffect(resetStateValues, [loanRepaymentRecord]);
  const validations = {
    loanRepaymentId: [{ type: "Required" }],
    interestOnly: [{ type: "Required" }],
    principalPlusInterest: [{ type: "Required" }],
    monthlyPayment: [{ type: "Required" }],
    interest: [{ type: "Required" }],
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
          loanRepaymentId,
          interestOnly,
          principalPlusInterest,
          monthlyPayment,
          interest,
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
            query: updateLoanRepayment.replaceAll("__typename", ""),
            variables: {
              input: {
                loanRepaymentId: loanRepaymentRecord.loanRepaymentId,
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
      {...getOverrideProps(overrides, "LoanRepaymentUpdateForm")}
      {...rest}
    >
      <TextField
        label="Loan repayment id"
        isRequired={true}
        isReadOnly={true}
        value={loanRepaymentId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              loanRepaymentId: value,
              interestOnly,
              principalPlusInterest,
              monthlyPayment,
              interest,
            };
            const result = onChange(modelFields);
            value = result?.loanRepaymentId ?? value;
          }
          if (errors.loanRepaymentId?.hasError) {
            runValidationTasks("loanRepaymentId", value);
          }
          setLoanRepaymentId(value);
        }}
        onBlur={() => runValidationTasks("loanRepaymentId", loanRepaymentId)}
        errorMessage={errors.loanRepaymentId?.errorMessage}
        hasError={errors.loanRepaymentId?.hasError}
        {...getOverrideProps(overrides, "loanRepaymentId")}
      ></TextField>
      <TextField
        label="Interest only"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={interestOnly}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanRepaymentId,
              interestOnly: value,
              principalPlusInterest,
              monthlyPayment,
              interest,
            };
            const result = onChange(modelFields);
            value = result?.interestOnly ?? value;
          }
          if (errors.interestOnly?.hasError) {
            runValidationTasks("interestOnly", value);
          }
          setInterestOnly(value);
        }}
        onBlur={() => runValidationTasks("interestOnly", interestOnly)}
        errorMessage={errors.interestOnly?.errorMessage}
        hasError={errors.interestOnly?.hasError}
        {...getOverrideProps(overrides, "interestOnly")}
      ></TextField>
      <TextField
        label="Principal plus interest"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={principalPlusInterest}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanRepaymentId,
              interestOnly,
              principalPlusInterest: value,
              monthlyPayment,
              interest,
            };
            const result = onChange(modelFields);
            value = result?.principalPlusInterest ?? value;
          }
          if (errors.principalPlusInterest?.hasError) {
            runValidationTasks("principalPlusInterest", value);
          }
          setPrincipalPlusInterest(value);
        }}
        onBlur={() =>
          runValidationTasks("principalPlusInterest", principalPlusInterest)
        }
        errorMessage={errors.principalPlusInterest?.errorMessage}
        hasError={errors.principalPlusInterest?.hasError}
        {...getOverrideProps(overrides, "principalPlusInterest")}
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
              loanRepaymentId,
              interestOnly,
              principalPlusInterest,
              monthlyPayment: value,
              interest,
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
        label="Interest"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={interest}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              loanRepaymentId,
              interestOnly,
              principalPlusInterest,
              monthlyPayment,
              interest: value,
            };
            const result = onChange(modelFields);
            value = result?.interest ?? value;
          }
          if (errors.interest?.hasError) {
            runValidationTasks("interest", value);
          }
          setInterest(value);
        }}
        onBlur={() => runValidationTasks("interest", interest)}
        errorMessage={errors.interest?.errorMessage}
        hasError={errors.interest?.hasError}
        {...getOverrideProps(overrides, "interest")}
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
          isDisabled={!(loanRepaymentIdProp || loanRepaymentModelProp)}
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
              !(loanRepaymentIdProp || loanRepaymentModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
