/* eslint-disable */
"use client";
import * as React from "react";
import {
  Button,
  Flex,
  Grid,
  SelectField,
  SwitchField,
  TextField,
} from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getAgency } from "./graphql/queries";
import { updateAgency } from "./graphql/mutations";
const client = generateClient();
export default function AgencyUpdateForm(props) {
  const {
    agencyId: agencyIdProp,
    agency: agencyModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    agencyId: "",
    name: "",
    accountType: "",
    email: "",
    abn: "",
    phone: "",
    logo: "",
    address: "",
    isBranch: false,
    parentAgencyId: "",
  };
  const [agencyId, setAgencyId] = React.useState(initialValues.agencyId);
  const [name, setName] = React.useState(initialValues.name);
  const [accountType, setAccountType] = React.useState(
    initialValues.accountType
  );
  const [email, setEmail] = React.useState(initialValues.email);
  const [abn, setAbn] = React.useState(initialValues.abn);
  const [phone, setPhone] = React.useState(initialValues.phone);
  const [logo, setLogo] = React.useState(initialValues.logo);
  const [address, setAddress] = React.useState(initialValues.address);
  const [isBranch, setIsBranch] = React.useState(initialValues.isBranch);
  const [parentAgencyId, setParentAgencyId] = React.useState(
    initialValues.parentAgencyId
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = agencyRecord
      ? { ...initialValues, ...agencyRecord }
      : initialValues;
    setAgencyId(cleanValues.agencyId);
    setName(cleanValues.name);
    setAccountType(cleanValues.accountType);
    setEmail(cleanValues.email);
    setAbn(cleanValues.abn);
    setPhone(cleanValues.phone);
    setLogo(cleanValues.logo);
    setAddress(cleanValues.address);
    setIsBranch(cleanValues.isBranch);
    setParentAgencyId(cleanValues.parentAgencyId);
    setErrors({});
  };
  const [agencyRecord, setAgencyRecord] = React.useState(agencyModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = agencyIdProp
        ? (
            await client.graphql({
              query: getAgency.replaceAll("__typename", ""),
              variables: { agencyId: agencyIdProp },
            })
          )?.data?.getAgency
        : agencyModelProp;
      setAgencyRecord(record);
    };
    queryData();
  }, [agencyIdProp, agencyModelProp]);
  React.useEffect(resetStateValues, [agencyRecord]);
  const validations = {
    agencyId: [{ type: "Required" }],
    name: [{ type: "Required" }],
    accountType: [],
    email: [{ type: "Required" }],
    abn: [{ type: "Required" }],
    phone: [{ type: "Required" }],
    logo: [],
    address: [],
    isBranch: [],
    parentAgencyId: [],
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
          agencyId,
          name,
          accountType: accountType ?? null,
          email,
          abn,
          phone,
          logo: logo ?? null,
          address: address ?? null,
          isBranch: isBranch ?? null,
          parentAgencyId: parentAgencyId ?? null,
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
            query: updateAgency.replaceAll("__typename", ""),
            variables: {
              input: {
                agencyId: agencyRecord.agencyId,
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
      {...getOverrideProps(overrides, "AgencyUpdateForm")}
      {...rest}
    >
      <TextField
        label="Agency id"
        isRequired={true}
        isReadOnly={true}
        value={agencyId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agencyId: value,
              name,
              accountType,
              email,
              abn,
              phone,
              logo,
              address,
              isBranch,
              parentAgencyId,
            };
            const result = onChange(modelFields);
            value = result?.agencyId ?? value;
          }
          if (errors.agencyId?.hasError) {
            runValidationTasks("agencyId", value);
          }
          setAgencyId(value);
        }}
        onBlur={() => runValidationTasks("agencyId", agencyId)}
        errorMessage={errors.agencyId?.errorMessage}
        hasError={errors.agencyId?.hasError}
        {...getOverrideProps(overrides, "agencyId")}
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
              agencyId,
              name: value,
              accountType,
              email,
              abn,
              phone,
              logo,
              address,
              isBranch,
              parentAgencyId,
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
      <SelectField
        label="Account type"
        placeholder="Please select an option"
        isDisabled={false}
        value={accountType}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agencyId,
              name,
              accountType: value,
              email,
              abn,
              phone,
              logo,
              address,
              isBranch,
              parentAgencyId,
            };
            const result = onChange(modelFields);
            value = result?.accountType ?? value;
          }
          if (errors.accountType?.hasError) {
            runValidationTasks("accountType", value);
          }
          setAccountType(value);
        }}
        onBlur={() => runValidationTasks("accountType", accountType)}
        errorMessage={errors.accountType?.errorMessage}
        hasError={errors.accountType?.hasError}
        {...getOverrideProps(overrides, "accountType")}
      >
        <option
          children="Individual"
          value="INDIVIDUAL"
          {...getOverrideProps(overrides, "accountTypeoption0")}
        ></option>
        <option
          children="Company"
          value="COMPANY"
          {...getOverrideProps(overrides, "accountTypeoption1")}
        ></option>
        <option
          children="Trust"
          value="TRUST"
          {...getOverrideProps(overrides, "accountTypeoption2")}
        ></option>
        <option
          children="Smsf"
          value="SMSF"
          {...getOverrideProps(overrides, "accountTypeoption3")}
        ></option>
      </SelectField>
      <TextField
        label="Email"
        isRequired={true}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agencyId,
              name,
              accountType,
              email: value,
              abn,
              phone,
              logo,
              address,
              isBranch,
              parentAgencyId,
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
        label="Abn"
        isRequired={true}
        isReadOnly={false}
        value={abn}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agencyId,
              name,
              accountType,
              email,
              abn: value,
              phone,
              logo,
              address,
              isBranch,
              parentAgencyId,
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
        isRequired={true}
        isReadOnly={false}
        value={phone}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agencyId,
              name,
              accountType,
              email,
              abn,
              phone: value,
              logo,
              address,
              isBranch,
              parentAgencyId,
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
        label="Logo"
        isRequired={false}
        isReadOnly={false}
        value={logo}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agencyId,
              name,
              accountType,
              email,
              abn,
              phone,
              logo: value,
              address,
              isBranch,
              parentAgencyId,
            };
            const result = onChange(modelFields);
            value = result?.logo ?? value;
          }
          if (errors.logo?.hasError) {
            runValidationTasks("logo", value);
          }
          setLogo(value);
        }}
        onBlur={() => runValidationTasks("logo", logo)}
        errorMessage={errors.logo?.errorMessage}
        hasError={errors.logo?.hasError}
        {...getOverrideProps(overrides, "logo")}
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
              agencyId,
              name,
              accountType,
              email,
              abn,
              phone,
              logo,
              address: value,
              isBranch,
              parentAgencyId,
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
      <SwitchField
        label="Is branch"
        defaultChecked={false}
        isDisabled={false}
        isChecked={isBranch}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              agencyId,
              name,
              accountType,
              email,
              abn,
              phone,
              logo,
              address,
              isBranch: value,
              parentAgencyId,
            };
            const result = onChange(modelFields);
            value = result?.isBranch ?? value;
          }
          if (errors.isBranch?.hasError) {
            runValidationTasks("isBranch", value);
          }
          setIsBranch(value);
        }}
        onBlur={() => runValidationTasks("isBranch", isBranch)}
        errorMessage={errors.isBranch?.errorMessage}
        hasError={errors.isBranch?.hasError}
        {...getOverrideProps(overrides, "isBranch")}
      ></SwitchField>
      <TextField
        label="Parent agency id"
        isRequired={false}
        isReadOnly={false}
        value={parentAgencyId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              agencyId,
              name,
              accountType,
              email,
              abn,
              phone,
              logo,
              address,
              isBranch,
              parentAgencyId: value,
            };
            const result = onChange(modelFields);
            value = result?.parentAgencyId ?? value;
          }
          if (errors.parentAgencyId?.hasError) {
            runValidationTasks("parentAgencyId", value);
          }
          setParentAgencyId(value);
        }}
        onBlur={() => runValidationTasks("parentAgencyId", parentAgencyId)}
        errorMessage={errors.parentAgencyId?.errorMessage}
        hasError={errors.parentAgencyId?.hasError}
        {...getOverrideProps(overrides, "parentAgencyId")}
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
          isDisabled={!(agencyIdProp || agencyModelProp)}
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
              !(agencyIdProp || agencyModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
