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
import { getProperty } from "./graphql/queries";
import { updateProperty } from "./graphql/mutations";
const client = generateClient();
export default function PropertyUpdateForm(props) {
  const {
    propertyId: propertyIdProp,
    property: propertyModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    propertyId: "",
    type: "",
    address: "",
    bedrooms: "",
    bathrooms: "",
    parking: "",
    garage: "",
    balcony: false,
    airCon: false,
    garden: false,
    openLiving: false,
    value: "",
    sizeSquareMeters: "",
  };
  const [propertyId, setPropertyId] = React.useState(initialValues.propertyId);
  const [type, setType] = React.useState(initialValues.type);
  const [address, setAddress] = React.useState(initialValues.address);
  const [bedrooms, setBedrooms] = React.useState(initialValues.bedrooms);
  const [bathrooms, setBathrooms] = React.useState(initialValues.bathrooms);
  const [parking, setParking] = React.useState(initialValues.parking);
  const [garage, setGarage] = React.useState(initialValues.garage);
  const [balcony, setBalcony] = React.useState(initialValues.balcony);
  const [airCon, setAirCon] = React.useState(initialValues.airCon);
  const [garden, setGarden] = React.useState(initialValues.garden);
  const [openLiving, setOpenLiving] = React.useState(initialValues.openLiving);
  const [value, setValue] = React.useState(initialValues.value);
  const [sizeSquareMeters, setSizeSquareMeters] = React.useState(
    initialValues.sizeSquareMeters
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = propertyRecord
      ? { ...initialValues, ...propertyRecord }
      : initialValues;
    setPropertyId(cleanValues.propertyId);
    setType(cleanValues.type);
    setAddress(cleanValues.address);
    setBedrooms(cleanValues.bedrooms);
    setBathrooms(cleanValues.bathrooms);
    setParking(cleanValues.parking);
    setGarage(cleanValues.garage);
    setBalcony(cleanValues.balcony);
    setAirCon(cleanValues.airCon);
    setGarden(cleanValues.garden);
    setOpenLiving(cleanValues.openLiving);
    setValue(cleanValues.value);
    setSizeSquareMeters(cleanValues.sizeSquareMeters);
    setErrors({});
  };
  const [propertyRecord, setPropertyRecord] = React.useState(propertyModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = propertyIdProp
        ? (
            await client.graphql({
              query: getProperty.replaceAll("__typename", ""),
              variables: { propertyId: propertyIdProp },
            })
          )?.data?.getProperty
        : propertyModelProp;
      setPropertyRecord(record);
    };
    queryData();
  }, [propertyIdProp, propertyModelProp]);
  React.useEffect(resetStateValues, [propertyRecord]);
  const validations = {
    propertyId: [{ type: "Required" }],
    type: [],
    address: [{ type: "Required" }],
    bedrooms: [],
    bathrooms: [],
    parking: [],
    garage: [],
    balcony: [],
    airCon: [],
    garden: [],
    openLiving: [],
    value: [],
    sizeSquareMeters: [],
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
          propertyId,
          type: type ?? null,
          address,
          bedrooms: bedrooms ?? null,
          bathrooms: bathrooms ?? null,
          parking: parking ?? null,
          garage: garage ?? null,
          balcony: balcony ?? null,
          airCon: airCon ?? null,
          garden: garden ?? null,
          openLiving: openLiving ?? null,
          value: value ?? null,
          sizeSquareMeters: sizeSquareMeters ?? null,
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
            query: updateProperty.replaceAll("__typename", ""),
            variables: {
              input: {
                propertyId: propertyRecord.propertyId,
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
      {...getOverrideProps(overrides, "PropertyUpdateForm")}
      {...rest}
    >
      <TextField
        label="Property id"
        isRequired={true}
        isReadOnly={true}
        value={propertyId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              propertyId: value,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.propertyId ?? value;
          }
          if (errors.propertyId?.hasError) {
            runValidationTasks("propertyId", value);
          }
          setPropertyId(value);
        }}
        onBlur={() => runValidationTasks("propertyId", propertyId)}
        errorMessage={errors.propertyId?.errorMessage}
        hasError={errors.propertyId?.hasError}
        {...getOverrideProps(overrides, "propertyId")}
      ></TextField>
      <SelectField
        label="Type"
        placeholder="Please select an option"
        isDisabled={false}
        value={type}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              propertyId,
              type: value,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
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
      >
        <option
          children="House"
          value="House"
          {...getOverrideProps(overrides, "typeoption0")}
        ></option>
        <option
          children="Apartment"
          value="Apartment"
          {...getOverrideProps(overrides, "typeoption1")}
        ></option>
        <option
          children="Commercial"
          value="Commercial"
          {...getOverrideProps(overrides, "typeoption2")}
        ></option>
      </SelectField>
      <TextField
        label="Address"
        isRequired={true}
        isReadOnly={false}
        value={address}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address: value,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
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
      <TextField
        label="Bedrooms"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={bedrooms}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms: value,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.bedrooms ?? value;
          }
          if (errors.bedrooms?.hasError) {
            runValidationTasks("bedrooms", value);
          }
          setBedrooms(value);
        }}
        onBlur={() => runValidationTasks("bedrooms", bedrooms)}
        errorMessage={errors.bedrooms?.errorMessage}
        hasError={errors.bedrooms?.hasError}
        {...getOverrideProps(overrides, "bedrooms")}
      ></TextField>
      <TextField
        label="Bathrooms"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={bathrooms}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms: value,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.bathrooms ?? value;
          }
          if (errors.bathrooms?.hasError) {
            runValidationTasks("bathrooms", value);
          }
          setBathrooms(value);
        }}
        onBlur={() => runValidationTasks("bathrooms", bathrooms)}
        errorMessage={errors.bathrooms?.errorMessage}
        hasError={errors.bathrooms?.hasError}
        {...getOverrideProps(overrides, "bathrooms")}
      ></TextField>
      <TextField
        label="Parking"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={parking}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking: value,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.parking ?? value;
          }
          if (errors.parking?.hasError) {
            runValidationTasks("parking", value);
          }
          setParking(value);
        }}
        onBlur={() => runValidationTasks("parking", parking)}
        errorMessage={errors.parking?.errorMessage}
        hasError={errors.parking?.hasError}
        {...getOverrideProps(overrides, "parking")}
      ></TextField>
      <TextField
        label="Garage"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={garage}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage: value,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.garage ?? value;
          }
          if (errors.garage?.hasError) {
            runValidationTasks("garage", value);
          }
          setGarage(value);
        }}
        onBlur={() => runValidationTasks("garage", garage)}
        errorMessage={errors.garage?.errorMessage}
        hasError={errors.garage?.hasError}
        {...getOverrideProps(overrides, "garage")}
      ></TextField>
      <SwitchField
        label="Balcony"
        defaultChecked={false}
        isDisabled={false}
        isChecked={balcony}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony: value,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.balcony ?? value;
          }
          if (errors.balcony?.hasError) {
            runValidationTasks("balcony", value);
          }
          setBalcony(value);
        }}
        onBlur={() => runValidationTasks("balcony", balcony)}
        errorMessage={errors.balcony?.errorMessage}
        hasError={errors.balcony?.hasError}
        {...getOverrideProps(overrides, "balcony")}
      ></SwitchField>
      <SwitchField
        label="Air con"
        defaultChecked={false}
        isDisabled={false}
        isChecked={airCon}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon: value,
              garden,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.airCon ?? value;
          }
          if (errors.airCon?.hasError) {
            runValidationTasks("airCon", value);
          }
          setAirCon(value);
        }}
        onBlur={() => runValidationTasks("airCon", airCon)}
        errorMessage={errors.airCon?.errorMessage}
        hasError={errors.airCon?.hasError}
        {...getOverrideProps(overrides, "airCon")}
      ></SwitchField>
      <SwitchField
        label="Garden"
        defaultChecked={false}
        isDisabled={false}
        isChecked={garden}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden: value,
              openLiving,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.garden ?? value;
          }
          if (errors.garden?.hasError) {
            runValidationTasks("garden", value);
          }
          setGarden(value);
        }}
        onBlur={() => runValidationTasks("garden", garden)}
        errorMessage={errors.garden?.errorMessage}
        hasError={errors.garden?.hasError}
        {...getOverrideProps(overrides, "garden")}
      ></SwitchField>
      <SwitchField
        label="Open living"
        defaultChecked={false}
        isDisabled={false}
        isChecked={openLiving}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving: value,
              value,
              sizeSquareMeters,
            };
            const result = onChange(modelFields);
            value = result?.openLiving ?? value;
          }
          if (errors.openLiving?.hasError) {
            runValidationTasks("openLiving", value);
          }
          setOpenLiving(value);
        }}
        onBlur={() => runValidationTasks("openLiving", openLiving)}
        errorMessage={errors.openLiving?.errorMessage}
        hasError={errors.openLiving?.hasError}
        {...getOverrideProps(overrides, "openLiving")}
      ></SwitchField>
      <TextField
        label="Value"
        isRequired={false}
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
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value: value,
              sizeSquareMeters,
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
        label="Size square meters"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={sizeSquareMeters}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              propertyId,
              type,
              address,
              bedrooms,
              bathrooms,
              parking,
              garage,
              balcony,
              airCon,
              garden,
              openLiving,
              value,
              sizeSquareMeters: value,
            };
            const result = onChange(modelFields);
            value = result?.sizeSquareMeters ?? value;
          }
          if (errors.sizeSquareMeters?.hasError) {
            runValidationTasks("sizeSquareMeters", value);
          }
          setSizeSquareMeters(value);
        }}
        onBlur={() => runValidationTasks("sizeSquareMeters", sizeSquareMeters)}
        errorMessage={errors.sizeSquareMeters?.errorMessage}
        hasError={errors.sizeSquareMeters?.hasError}
        {...getOverrideProps(overrides, "sizeSquareMeters")}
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
          isDisabled={!(propertyIdProp || propertyModelProp)}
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
              !(propertyIdProp || propertyModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
