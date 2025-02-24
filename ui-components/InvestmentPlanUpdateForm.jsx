/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getInvestmentPlan } from "./graphql/queries";
import { updateInvestmentPlan } from "./graphql/mutations";
const client = generateClient();
export default function InvestmentPlanUpdateForm(props) {
  const {
    investmentPlanId: investmentPlanIdProp,
    investmentPlan: investmentPlanModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    investmentPlanId: "",
    notes: "",
  };
  const [investmentPlanId, setInvestmentPlanId] = React.useState(
    initialValues.investmentPlanId
  );
  const [notes, setNotes] = React.useState(initialValues.notes);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = investmentPlanRecord
      ? { ...initialValues, ...investmentPlanRecord }
      : initialValues;
    setInvestmentPlanId(cleanValues.investmentPlanId);
    setNotes(cleanValues.notes);
    setErrors({});
  };
  const [investmentPlanRecord, setInvestmentPlanRecord] = React.useState(
    investmentPlanModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = investmentPlanIdProp
        ? (
            await client.graphql({
              query: getInvestmentPlan.replaceAll("__typename", ""),
              variables: { investmentPlanId: investmentPlanIdProp },
            })
          )?.data?.getInvestmentPlan
        : investmentPlanModelProp;
      setInvestmentPlanRecord(record);
    };
    queryData();
  }, [investmentPlanIdProp, investmentPlanModelProp]);
  React.useEffect(resetStateValues, [investmentPlanRecord]);
  const validations = {
    investmentPlanId: [{ type: "Required" }],
    notes: [],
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
          investmentPlanId,
          notes: notes ?? null,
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
            query: updateInvestmentPlan.replaceAll("__typename", ""),
            variables: {
              input: {
                investmentPlanId: investmentPlanRecord.investmentPlanId,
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
      {...getOverrideProps(overrides, "InvestmentPlanUpdateForm")}
      {...rest}
    >
      <TextField
        label="Investment plan id"
        isRequired={true}
        isReadOnly={true}
        value={investmentPlanId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              investmentPlanId: value,
              notes,
            };
            const result = onChange(modelFields);
            value = result?.investmentPlanId ?? value;
          }
          if (errors.investmentPlanId?.hasError) {
            runValidationTasks("investmentPlanId", value);
          }
          setInvestmentPlanId(value);
        }}
        onBlur={() => runValidationTasks("investmentPlanId", investmentPlanId)}
        errorMessage={errors.investmentPlanId?.errorMessage}
        hasError={errors.investmentPlanId?.hasError}
        {...getOverrideProps(overrides, "investmentPlanId")}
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
              investmentPlanId,
              notes: value,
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
          isDisabled={!(investmentPlanIdProp || investmentPlanModelProp)}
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
              !(investmentPlanIdProp || investmentPlanModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
