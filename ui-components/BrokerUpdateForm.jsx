/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getBroker } from "./graphql/queries";
import { updateBroker } from "./graphql/mutations";
const client = generateClient();
export default function BrokerUpdateForm(props) {
  const {
    brokerId: brokerIdProp,
    broker: brokerModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    brokerId: "",
    name: "",
    abn: "",
    phone: "",
    mobile: "",
    email: "",
  };
  const [brokerId, setBrokerId] = React.useState(initialValues.brokerId);
  const [name, setName] = React.useState(initialValues.name);
  const [abn, setAbn] = React.useState(initialValues.abn);
  const [phone, setPhone] = React.useState(initialValues.phone);
  const [mobile, setMobile] = React.useState(initialValues.mobile);
  const [email, setEmail] = React.useState(initialValues.email);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = brokerRecord
      ? { ...initialValues, ...brokerRecord }
      : initialValues;
    setBrokerId(cleanValues.brokerId);
    setName(cleanValues.name);
    setAbn(cleanValues.abn);
    setPhone(cleanValues.phone);
    setMobile(cleanValues.mobile);
    setEmail(cleanValues.email);
    setErrors({});
  };
  const [brokerRecord, setBrokerRecord] = React.useState(brokerModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = brokerIdProp
        ? (
            await client.graphql({
              query: getBroker.replaceAll("__typename", ""),
              variables: { brokerId: brokerIdProp },
            })
          )?.data?.getBroker
        : brokerModelProp;
      setBrokerRecord(record);
    };
    queryData();
  }, [brokerIdProp, brokerModelProp]);
  React.useEffect(resetStateValues, [brokerRecord]);
  const validations = {
    brokerId: [{ type: "Required" }],
    name: [{ type: "Required" }],
    abn: [],
    phone: [],
    mobile: [],
    email: [],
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
          brokerId,
          name,
          abn: abn ?? null,
          phone: phone ?? null,
          mobile: mobile ?? null,
          email: email ?? null,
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
            query: updateBroker.replaceAll("__typename", ""),
            variables: {
              input: {
                brokerId: brokerRecord.brokerId,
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
      {...getOverrideProps(overrides, "BrokerUpdateForm")}
      {...rest}
    >
      <TextField
        label="Broker id"
        isRequired={true}
        isReadOnly={true}
        value={brokerId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              brokerId: value,
              name,
              abn,
              phone,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.brokerId ?? value;
          }
          if (errors.brokerId?.hasError) {
            runValidationTasks("brokerId", value);
          }
          setBrokerId(value);
        }}
        onBlur={() => runValidationTasks("brokerId", brokerId)}
        errorMessage={errors.brokerId?.errorMessage}
        hasError={errors.brokerId?.hasError}
        {...getOverrideProps(overrides, "brokerId")}
      ></TextField>
      <TextField
        label="Name"
        isRequired={true}
        isReadOnly={false}
        value={name}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              brokerId,
              name: value,
              abn,
              phone,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.name ?? value;
          }
          if (errors.name?.hasError) {
            runValidationTasks("name", value);
          }
          setName(value);
        }}
        onBlur={() => runValidationTasks("name", name)}
        errorMessage={errors.name?.errorMessage}
        hasError={errors.name?.hasError}
        {...getOverrideProps(overrides, "name")}
      ></TextField>
      <TextField
        label="Abn"
        isRequired={false}
        isReadOnly={false}
        value={abn}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              brokerId,
              name,
              abn: value,
              phone,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.abn ?? value;
          }
          if (errors.abn?.hasError) {
            runValidationTasks("abn", value);
          }
          setAbn(value);
        }}
        onBlur={() => runValidationTasks("abn", abn)}
        errorMessage={errors.abn?.errorMessage}
        hasError={errors.abn?.hasError}
        {...getOverrideProps(overrides, "abn")}
      ></TextField>
      <TextField
        label="Phone"
        isRequired={false}
        isReadOnly={false}
        value={phone}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              brokerId,
              name,
              abn,
              phone: value,
              mobile,
              email,
            };
            const result = onChange(modelFields);
            value = result?.phone ?? value;
          }
          if (errors.phone?.hasError) {
            runValidationTasks("phone", value);
          }
          setPhone(value);
        }}
        onBlur={() => runValidationTasks("phone", phone)}
        errorMessage={errors.phone?.errorMessage}
        hasError={errors.phone?.hasError}
        {...getOverrideProps(overrides, "phone")}
      ></TextField>
      <TextField
        label="Mobile"
        isRequired={false}
        isReadOnly={false}
        value={mobile}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              brokerId,
              name,
              abn,
              phone,
              mobile: value,
              email,
            };
            const result = onChange(modelFields);
            value = result?.mobile ?? value;
          }
          if (errors.mobile?.hasError) {
            runValidationTasks("mobile", value);
          }
          setMobile(value);
        }}
        onBlur={() => runValidationTasks("mobile", mobile)}
        errorMessage={errors.mobile?.errorMessage}
        hasError={errors.mobile?.hasError}
        {...getOverrideProps(overrides, "mobile")}
      ></TextField>
      <TextField
        label="Email"
        isRequired={false}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              brokerId,
              name,
              abn,
              phone,
              mobile,
              email: value,
            };
            const result = onChange(modelFields);
            value = result?.email ?? value;
          }
          if (errors.email?.hasError) {
            runValidationTasks("email", value);
          }
          setEmail(value);
        }}
        onBlur={() => runValidationTasks("email", email)}
        errorMessage={errors.email?.errorMessage}
        hasError={errors.email?.hasError}
        {...getOverrideProps(overrides, "email")}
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
          isDisabled={!(brokerIdProp || brokerModelProp)}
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
              !(brokerIdProp || brokerModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
