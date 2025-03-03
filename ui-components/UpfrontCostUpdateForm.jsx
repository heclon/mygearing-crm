/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getUpfrontCost } from "./graphql/queries";
import { updateUpfrontCost } from "./graphql/mutations";
const client = generateClient();
export default function UpfrontCostUpdateForm(props) {
  const {
    upfrontCostId: upfrontCostIdProp,
    upfrontCost: upfrontCostModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    upfrontCostId: "",
    deposit: "",
    stampDuty: "",
    conveyancing: "",
    engagementFee: "",
    strataReport: "",
    petsAndBuildingReport: "",
    adjustment: "",
  };
  const [upfrontCostId, setUpfrontCostId] = React.useState(
    initialValues.upfrontCostId
  );
  const [deposit, setDeposit] = React.useState(initialValues.deposit);
  const [stampDuty, setStampDuty] = React.useState(initialValues.stampDuty);
  const [conveyancing, setConveyancing] = React.useState(
    initialValues.conveyancing
  );
  const [engagementFee, setEngagementFee] = React.useState(
    initialValues.engagementFee
  );
  const [strataReport, setStrataReport] = React.useState(
    initialValues.strataReport
  );
  const [petsAndBuildingReport, setPetsAndBuildingReport] = React.useState(
    initialValues.petsAndBuildingReport
  );
  const [adjustment, setAdjustment] = React.useState(initialValues.adjustment);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = upfrontCostRecord
      ? { ...initialValues, ...upfrontCostRecord }
      : initialValues;
    setUpfrontCostId(cleanValues.upfrontCostId);
    setDeposit(cleanValues.deposit);
    setStampDuty(cleanValues.stampDuty);
    setConveyancing(cleanValues.conveyancing);
    setEngagementFee(cleanValues.engagementFee);
    setStrataReport(cleanValues.strataReport);
    setPetsAndBuildingReport(cleanValues.petsAndBuildingReport);
    setAdjustment(cleanValues.adjustment);
    setErrors({});
  };
  const [upfrontCostRecord, setUpfrontCostRecord] =
    React.useState(upfrontCostModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = upfrontCostIdProp
        ? (
            await client.graphql({
              query: getUpfrontCost.replaceAll("__typename", ""),
              variables: { upfrontCostId: upfrontCostIdProp },
            })
          )?.data?.getUpfrontCost
        : upfrontCostModelProp;
      setUpfrontCostRecord(record);
    };
    queryData();
  }, [upfrontCostIdProp, upfrontCostModelProp]);
  React.useEffect(resetStateValues, [upfrontCostRecord]);
  const validations = {
    upfrontCostId: [{ type: "Required" }],
    deposit: [],
    stampDuty: [],
    conveyancing: [],
    engagementFee: [],
    strataReport: [],
    petsAndBuildingReport: [],
    adjustment: [],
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
          upfrontCostId,
          deposit: deposit ?? null,
          stampDuty: stampDuty ?? null,
          conveyancing: conveyancing ?? null,
          engagementFee: engagementFee ?? null,
          strataReport: strataReport ?? null,
          petsAndBuildingReport: petsAndBuildingReport ?? null,
          adjustment: adjustment ?? null,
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
            query: updateUpfrontCost.replaceAll("__typename", ""),
            variables: {
              input: {
                upfrontCostId: upfrontCostRecord.upfrontCostId,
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
      {...getOverrideProps(overrides, "UpfrontCostUpdateForm")}
      {...rest}
    >
      <TextField
        label="Upfront cost id"
        isRequired={true}
        isReadOnly={true}
        value={upfrontCostId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              upfrontCostId: value,
              deposit,
              stampDuty,
              conveyancing,
              engagementFee,
              strataReport,
              petsAndBuildingReport,
              adjustment,
            };
            const result = onChange(modelFields);
            value = result?.upfrontCostId ?? value;
          }
          if (errors.upfrontCostId?.hasError) {
            runValidationTasks("upfrontCostId", value);
          }
          setUpfrontCostId(value);
        }}
        onBlur={() => runValidationTasks("upfrontCostId", upfrontCostId)}
        errorMessage={errors.upfrontCostId?.errorMessage}
        hasError={errors.upfrontCostId?.hasError}
        {...getOverrideProps(overrides, "upfrontCostId")}
      ></TextField>
      <TextField
        label="Deposit"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={deposit}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              upfrontCostId,
              deposit: value,
              stampDuty,
              conveyancing,
              engagementFee,
              strataReport,
              petsAndBuildingReport,
              adjustment,
            };
            const result = onChange(modelFields);
            value = result?.deposit ?? value;
          }
          if (errors.deposit?.hasError) {
            runValidationTasks("deposit", value);
          }
          setDeposit(value);
        }}
        onBlur={() => runValidationTasks("deposit", deposit)}
        errorMessage={errors.deposit?.errorMessage}
        hasError={errors.deposit?.hasError}
        {...getOverrideProps(overrides, "deposit")}
      ></TextField>
      <TextField
        label="Stamp duty"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={stampDuty}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              upfrontCostId,
              deposit,
              stampDuty: value,
              conveyancing,
              engagementFee,
              strataReport,
              petsAndBuildingReport,
              adjustment,
            };
            const result = onChange(modelFields);
            value = result?.stampDuty ?? value;
          }
          if (errors.stampDuty?.hasError) {
            runValidationTasks("stampDuty", value);
          }
          setStampDuty(value);
        }}
        onBlur={() => runValidationTasks("stampDuty", stampDuty)}
        errorMessage={errors.stampDuty?.errorMessage}
        hasError={errors.stampDuty?.hasError}
        {...getOverrideProps(overrides, "stampDuty")}
      ></TextField>
      <TextField
        label="Conveyancing"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={conveyancing}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              upfrontCostId,
              deposit,
              stampDuty,
              conveyancing: value,
              engagementFee,
              strataReport,
              petsAndBuildingReport,
              adjustment,
            };
            const result = onChange(modelFields);
            value = result?.conveyancing ?? value;
          }
          if (errors.conveyancing?.hasError) {
            runValidationTasks("conveyancing", value);
          }
          setConveyancing(value);
        }}
        onBlur={() => runValidationTasks("conveyancing", conveyancing)}
        errorMessage={errors.conveyancing?.errorMessage}
        hasError={errors.conveyancing?.hasError}
        {...getOverrideProps(overrides, "conveyancing")}
      ></TextField>
      <TextField
        label="Engagement fee"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={engagementFee}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              upfrontCostId,
              deposit,
              stampDuty,
              conveyancing,
              engagementFee: value,
              strataReport,
              petsAndBuildingReport,
              adjustment,
            };
            const result = onChange(modelFields);
            value = result?.engagementFee ?? value;
          }
          if (errors.engagementFee?.hasError) {
            runValidationTasks("engagementFee", value);
          }
          setEngagementFee(value);
        }}
        onBlur={() => runValidationTasks("engagementFee", engagementFee)}
        errorMessage={errors.engagementFee?.errorMessage}
        hasError={errors.engagementFee?.hasError}
        {...getOverrideProps(overrides, "engagementFee")}
      ></TextField>
      <TextField
        label="Strata report"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={strataReport}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              upfrontCostId,
              deposit,
              stampDuty,
              conveyancing,
              engagementFee,
              strataReport: value,
              petsAndBuildingReport,
              adjustment,
            };
            const result = onChange(modelFields);
            value = result?.strataReport ?? value;
          }
          if (errors.strataReport?.hasError) {
            runValidationTasks("strataReport", value);
          }
          setStrataReport(value);
        }}
        onBlur={() => runValidationTasks("strataReport", strataReport)}
        errorMessage={errors.strataReport?.errorMessage}
        hasError={errors.strataReport?.hasError}
        {...getOverrideProps(overrides, "strataReport")}
      ></TextField>
      <TextField
        label="Pets and building report"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={petsAndBuildingReport}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              upfrontCostId,
              deposit,
              stampDuty,
              conveyancing,
              engagementFee,
              strataReport,
              petsAndBuildingReport: value,
              adjustment,
            };
            const result = onChange(modelFields);
            value = result?.petsAndBuildingReport ?? value;
          }
          if (errors.petsAndBuildingReport?.hasError) {
            runValidationTasks("petsAndBuildingReport", value);
          }
          setPetsAndBuildingReport(value);
        }}
        onBlur={() =>
          runValidationTasks("petsAndBuildingReport", petsAndBuildingReport)
        }
        errorMessage={errors.petsAndBuildingReport?.errorMessage}
        hasError={errors.petsAndBuildingReport?.hasError}
        {...getOverrideProps(overrides, "petsAndBuildingReport")}
      ></TextField>
      <TextField
        label="Adjustment"
        isRequired={false}
        isReadOnly={false}
        value={adjustment}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              upfrontCostId,
              deposit,
              stampDuty,
              conveyancing,
              engagementFee,
              strataReport,
              petsAndBuildingReport,
              adjustment: value,
            };
            const result = onChange(modelFields);
            value = result?.adjustment ?? value;
          }
          if (errors.adjustment?.hasError) {
            runValidationTasks("adjustment", value);
          }
          setAdjustment(value);
        }}
        onBlur={() => runValidationTasks("adjustment", adjustment)}
        errorMessage={errors.adjustment?.errorMessage}
        hasError={errors.adjustment?.hasError}
        {...getOverrideProps(overrides, "adjustment")}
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
          isDisabled={!(upfrontCostIdProp || upfrontCostModelProp)}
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
              !(upfrontCostIdProp || upfrontCostModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
