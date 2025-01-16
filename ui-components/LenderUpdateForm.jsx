/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getLender } from "./graphql/queries";
import { updateLender } from "./graphql/mutations";
const client = generateClient();
export default function LenderUpdateForm(props) {
  const {
    lenderId: lenderIdProp,
    lender: lenderModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    lenderId: "",
    account: "",
    name: "",
    abn: "",
    email: "",
    phone: "",
    address: "",
  };
  const [lenderId, setLenderId] = React.useState(initialValues.lenderId);
  const [account, setAccount] = React.useState(initialValues.account);
  const [name, setName] = React.useState(initialValues.name);
  const [abn, setAbn] = React.useState(initialValues.abn);
  const [email, setEmail] = React.useState(initialValues.email);
  const [phone, setPhone] = React.useState(initialValues.phone);
  const [address, setAddress] = React.useState(initialValues.address);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = lenderRecord
      ? { ...initialValues, ...lenderRecord }
      : initialValues;
    setLenderId(cleanValues.lenderId);
    setAccount(cleanValues.account);
    setName(cleanValues.name);
    setAbn(cleanValues.abn);
    setEmail(cleanValues.email);
    setPhone(cleanValues.phone);
    setAddress(cleanValues.address);
    setErrors({});
  };
  const [lenderRecord, setLenderRecord] = React.useState(lenderModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = lenderIdProp
        ? (
            await client.graphql({
              query: getLender.replaceAll("__typename", ""),
              variables: { lenderId: lenderIdProp },
            })
          )?.data?.getLender
        : lenderModelProp;
      setLenderRecord(record);
    };
    queryData();
  }, [lenderIdProp, lenderModelProp]);
  React.useEffect(resetStateValues, [lenderRecord]);
  const validations = {
    lenderId: [{ type: "Required" }],
    account: [],
    name: [{ type: "Required" }],
    abn: [],
    email: [{ type: "Required" }],
    phone: [],
    address: [],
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
          lenderId,
          account: account ?? null,
          name,
          abn: abn ?? null,
          email,
          phone: phone ?? null,
          address: address ?? null,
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
            query: updateLender.replaceAll("__typename", ""),
            variables: {
              input: {
                lenderId: lenderRecord.lenderId,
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
      {...getOverrideProps(overrides, "LenderUpdateForm")}
      {...rest}
    >
      <TextField
        label="Lender id"
        isRequired={true}
        isReadOnly={true}
        value={lenderId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              lenderId: value,
              account,
              name,
              abn,
              email,
              phone,
              address,
            };
            const result = onChange(modelFields);
            value = result?.lenderId ?? value;
          }
          if (errors.lenderId?.hasError) {
            runValidationTasks("lenderId", value);
          }
          setLenderId(value);
        }}
        onBlur={() => runValidationTasks("lenderId", lenderId)}
        errorMessage={errors.lenderId?.errorMessage}
        hasError={errors.lenderId?.hasError}
        {...getOverrideProps(overrides, "lenderId")}
      ></TextField>
      <TextField
        label="Account"
        isRequired={false}
        isReadOnly={false}
        value={account}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              lenderId,
              account: value,
              name,
              abn,
              email,
              phone,
              address,
            };
            const result = onChange(modelFields);
            value = result?.account ?? value;
          }
          if (errors.account?.hasError) {
            runValidationTasks("account", value);
          }
          setAccount(value);
        }}
        onBlur={() => runValidationTasks("account", account)}
        errorMessage={errors.account?.errorMessage}
        hasError={errors.account?.hasError}
        {...getOverrideProps(overrides, "account")}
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
              lenderId,
              account,
              name: value,
              abn,
              email,
              phone,
              address,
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
              lenderId,
              account,
              name,
              abn: value,
              email,
              phone,
              address,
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
        label="Email"
        isRequired={true}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              lenderId,
              account,
              name,
              abn,
              email: value,
              phone,
              address,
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
      <TextField
        label="Phone"
        isRequired={false}
        isReadOnly={false}
        value={phone}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              lenderId,
              account,
              name,
              abn,
              email,
              phone: value,
              address,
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
        label="Address"
        isRequired={false}
        isReadOnly={false}
        value={address}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              lenderId,
              account,
              name,
              abn,
              email,
              phone,
              address: value,
            };
            const result = onChange(modelFields);
            value = result?.address ?? value;
          }
          if (errors.address?.hasError) {
            runValidationTasks("address", value);
          }
          setAddress(value);
        }}
        onBlur={() => runValidationTasks("address", address)}
        errorMessage={errors.address?.errorMessage}
        hasError={errors.address?.hasError}
        {...getOverrideProps(overrides, "address")}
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
          isDisabled={!(lenderIdProp || lenderModelProp)}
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
              !(lenderIdProp || lenderModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
