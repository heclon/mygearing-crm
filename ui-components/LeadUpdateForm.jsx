/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getLead } from "./graphql/queries";
import { updateLead } from "./graphql/mutations";
const client = generateClient();
export default function LeadUpdateForm(props) {
  const {
    leadId: leadIdProp,
    lead: leadModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    leadId: "",
    notes: "",
    createdDate: "",
  };
  const [leadId, setLeadId] = React.useState(initialValues.leadId);
  const [notes, setNotes] = React.useState(initialValues.notes);
  const [createdDate, setCreatedDate] = React.useState(
    initialValues.createdDate
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = leadRecord
      ? { ...initialValues, ...leadRecord }
      : initialValues;
    setLeadId(cleanValues.leadId);
    setNotes(cleanValues.notes);
    setCreatedDate(cleanValues.createdDate);
    setErrors({});
  };
  const [leadRecord, setLeadRecord] = React.useState(leadModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = leadIdProp
        ? (
            await client.graphql({
              query: getLead.replaceAll("__typename", ""),
              variables: { leadId: leadIdProp },
            })
          )?.data?.getLead
        : leadModelProp;
      setLeadRecord(record);
    };
    queryData();
  }, [leadIdProp, leadModelProp]);
  React.useEffect(resetStateValues, [leadRecord]);
  const validations = {
    leadId: [{ type: "Required" }],
    notes: [],
    createdDate: [{ type: "Required" }],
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
          leadId,
          notes: notes ?? null,
          createdDate,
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
            query: updateLead.replaceAll("__typename", ""),
            variables: {
              input: {
                leadId: leadRecord.leadId,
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
      {...getOverrideProps(overrides, "LeadUpdateForm")}
      {...rest}
    >
      <TextField
        label="Lead id"
        isRequired={true}
        isReadOnly={true}
        value={leadId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              leadId: value,
              notes,
              createdDate,
            };
            const result = onChange(modelFields);
            value = result?.leadId ?? value;
          }
          if (errors.leadId?.hasError) {
            runValidationTasks("leadId", value);
          }
          setLeadId(value);
        }}
        onBlur={() => runValidationTasks("leadId", leadId)}
        errorMessage={errors.leadId?.errorMessage}
        hasError={errors.leadId?.hasError}
        {...getOverrideProps(overrides, "leadId")}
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
              leadId,
              notes: value,
              createdDate,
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
        label="Created date"
        isRequired={true}
        isReadOnly={false}
        type="date"
        value={createdDate}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              leadId,
              notes,
              createdDate: value,
            };
            const result = onChange(modelFields);
            value = result?.createdDate ?? value;
          }
          if (errors.createdDate?.hasError) {
            runValidationTasks("createdDate", value);
          }
          setCreatedDate(value);
        }}
        onBlur={() => runValidationTasks("createdDate", createdDate)}
        errorMessage={errors.createdDate?.errorMessage}
        hasError={errors.createdDate?.hasError}
        {...getOverrideProps(overrides, "createdDate")}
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
          isDisabled={!(leadIdProp || leadModelProp)}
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
              !(leadIdProp || leadModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
