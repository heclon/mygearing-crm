/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getTotalMonthlyPayment } from "./graphql/queries";
import { updateTotalMonthlyPayment } from "./graphql/mutations";
const client = generateClient();
export default function TotalMonthlyPaymentUpdateForm(props) {
  const {
    totalMonthlyPaymentId: totalMonthlyPaymentIdProp,
    totalMonthlyPayment: totalMonthlyPaymentModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    totalMonthlyPaymentId: "",
    interest: "",
    principal: "",
    total: "",
  };
  const [totalMonthlyPaymentId, setTotalMonthlyPaymentId] = React.useState(
    initialValues.totalMonthlyPaymentId
  );
  const [interest, setInterest] = React.useState(initialValues.interest);
  const [principal, setPrincipal] = React.useState(initialValues.principal);
  const [total, setTotal] = React.useState(initialValues.total);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = totalMonthlyPaymentRecord
      ? { ...initialValues, ...totalMonthlyPaymentRecord }
      : initialValues;
    setTotalMonthlyPaymentId(cleanValues.totalMonthlyPaymentId);
    setInterest(cleanValues.interest);
    setPrincipal(cleanValues.principal);
    setTotal(cleanValues.total);
    setErrors({});
  };
  const [totalMonthlyPaymentRecord, setTotalMonthlyPaymentRecord] =
    React.useState(totalMonthlyPaymentModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = totalMonthlyPaymentIdProp
        ? (
            await client.graphql({
              query: getTotalMonthlyPayment.replaceAll("__typename", ""),
              variables: { totalMonthlyPaymentId: totalMonthlyPaymentIdProp },
            })
          )?.data?.getTotalMonthlyPayment
        : totalMonthlyPaymentModelProp;
      setTotalMonthlyPaymentRecord(record);
    };
    queryData();
  }, [totalMonthlyPaymentIdProp, totalMonthlyPaymentModelProp]);
  React.useEffect(resetStateValues, [totalMonthlyPaymentRecord]);
  const validations = {
    totalMonthlyPaymentId: [{ type: "Required" }],
    interest: [],
    principal: [],
    total: [],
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
          totalMonthlyPaymentId,
          interest: interest ?? null,
          principal: principal ?? null,
          total: total ?? null,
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
            query: updateTotalMonthlyPayment.replaceAll("__typename", ""),
            variables: {
              input: {
                totalMonthlyPaymentId:
                  totalMonthlyPaymentRecord.totalMonthlyPaymentId,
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
      {...getOverrideProps(overrides, "TotalMonthlyPaymentUpdateForm")}
      {...rest}
    >
      <TextField
        label="Total monthly payment id"
        isRequired={true}
        isReadOnly={true}
        value={totalMonthlyPaymentId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              totalMonthlyPaymentId: value,
              interest,
              principal,
              total,
            };
            const result = onChange(modelFields);
            value = result?.totalMonthlyPaymentId ?? value;
          }
          if (errors.totalMonthlyPaymentId?.hasError) {
            runValidationTasks("totalMonthlyPaymentId", value);
          }
          setTotalMonthlyPaymentId(value);
        }}
        onBlur={() =>
          runValidationTasks("totalMonthlyPaymentId", totalMonthlyPaymentId)
        }
        errorMessage={errors.totalMonthlyPaymentId?.errorMessage}
        hasError={errors.totalMonthlyPaymentId?.hasError}
        {...getOverrideProps(overrides, "totalMonthlyPaymentId")}
      ></TextField>
      <TextField
        label="Interest"
        isRequired={false}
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
              totalMonthlyPaymentId,
              interest: value,
              principal,
              total,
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
      <TextField
        label="Principal"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={principal}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              totalMonthlyPaymentId,
              interest,
              principal: value,
              total,
            };
            const result = onChange(modelFields);
            value = result?.principal ?? value;
          }
          if (errors.principal?.hasError) {
            runValidationTasks("principal", value);
          }
          setPrincipal(value);
        }}
        onBlur={() => runValidationTasks("principal", principal)}
        errorMessage={errors.principal?.errorMessage}
        hasError={errors.principal?.hasError}
        {...getOverrideProps(overrides, "principal")}
      ></TextField>
      <TextField
        label="Total"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={total}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              totalMonthlyPaymentId,
              interest,
              principal,
              total: value,
            };
            const result = onChange(modelFields);
            value = result?.total ?? value;
          }
          if (errors.total?.hasError) {
            runValidationTasks("total", value);
          }
          setTotal(value);
        }}
        onBlur={() => runValidationTasks("total", total)}
        errorMessage={errors.total?.errorMessage}
        hasError={errors.total?.hasError}
        {...getOverrideProps(overrides, "total")}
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
          isDisabled={
            !(totalMonthlyPaymentIdProp || totalMonthlyPaymentModelProp)
          }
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
              !(totalMonthlyPaymentIdProp || totalMonthlyPaymentModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
