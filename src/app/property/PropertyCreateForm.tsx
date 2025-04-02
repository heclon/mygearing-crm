"use client";
import React, { useRef } from "react";
import { Formik, Form, FormikProps } from "formik";
import * as Yup from "yup";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";

export interface PropertyCreateFormInputValues {
  propertyId?: string;
  type?: "House" | "Apartment" | "Commercial";
  address: string;
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;
  garage?: number;
  balcony?: boolean;
  airCon?: boolean;
  openLiving?: boolean;
  value?: number;
  sizeSquareMeters?: number;
  projectId?: string;
}

interface PropertyCreateFormProps {
  onSubmit: (data: PropertyCreateFormInputValues) => void;
  isLoading?: boolean;
}

const propertyTypes = [
  { label: "House", value: "House" },
  { label: "Apartment", value: "Apartment" },
  { label: "Commercial", value: "Commercial" },
];

// Define validation schema using Yup
const validationSchema = Yup.object().shape({
  type: Yup.string()
    .oneOf(["House", "Apartment", "Commercial"], "Invalid property type")
    .required("Property type is required"),
  address: Yup.string()
    .required("Address is required")
    .min(5, "Address should be at least 5 characters"),
  value: Yup.number()
    .required("Value is required")
    .min(1, "Value must be greater than zero")
    .typeError("Value is required"),
  sizeSquareMeters: Yup.number()
    .required("Size is required")
    .min(1, "Size must be greater than zero")
    .typeError("Size is required"),
});

const PropertyCreateForm: React.FC<PropertyCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const formRef = useRef<HTMLFormElement>(null);

  const initialValues: PropertyCreateFormInputValues = {
    propertyId: "",
    type: undefined,
    address: "",
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    garage: 0,
    balcony: false,
    airCon: false,
    openLiving: false,
    value: 0,
    sizeSquareMeters: 0,
  };

  const handleFormSubmit = async (values: PropertyCreateFormInputValues) => {
    try {
      await onSubmit(values);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const fieldStyle = {
    width: "100%",
    maxWidth: "100%",
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Property Registration Form
        </h3>
      </div>
      {isLoading ? (
        <Loader />
      ) : (
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleFormSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
            resetForm,
            isSubmitting,
          }: FormikProps<PropertyCreateFormInputValues>) => (
            <Form ref={formRef} className="flex flex-col gap-5.5 p-6.5">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Value (AUD) <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <InputNumber
                      value={values.value}
                      onValueChange={(e) => {
                        // If the input is cleared (null) don't convert to 0
                        setFieldValue(
                          "value",
                          e.value === null ? undefined : e.value,
                        );
                      }}
                      name="value"
                      mode="currency"
                      currency="AUD"
                      locale="en-AU"
                      className="w-full"
                      onBlur={handleBlur}
                      inputClassName={`w-full ${
                        touched.value && errors.value
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(touched.value && errors.value)}
                      style={
                        touched.value && errors.value
                          ? {
                              width: "100%",
                              border: "1px solid red",
                              borderRadius: "6px",
                            }
                          : { width: "100%" }
                      }
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.value && errors.value && (
                      <span className="text-sm text-danger">
                        {errors.value}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-span-1">
                  <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Size (m²) <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <InputNumber
                      id="sizeSquareMeters"
                      name="sizeSquareMeters"
                      value={values.sizeSquareMeters}
                      onValueChange={(e) => {
                        // If the input is cleared (null) don't convert to 0
                        setFieldValue(
                          "sizeSquareMeters",
                          e.value === null ? undefined : e.value,
                        );
                      }}
                      onBlur={handleBlur}
                      min={0}
                      suffix=" m²"
                      className="w-full"
                      inputClassName={`w-full ${
                        touched.sizeSquareMeters && errors.sizeSquareMeters
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(
                        touched.sizeSquareMeters && errors.sizeSquareMeters,
                      )}
                      style={
                        touched.sizeSquareMeters && errors.sizeSquareMeters
                          ? {
                              width: "100%",
                              // outline: "1px solid red",
                              border: "1px solid red",
                              borderRadius: "6px",
                            }
                          : { width: "100%" }
                      }
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.sizeSquareMeters && errors.sizeSquareMeters && (
                      <span className="text-sm text-danger">
                        {errors.sizeSquareMeters}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-span-1">
                  <label
                    htmlFor="type"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Property Type <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="type"
                      name="type"
                      value={values.type}
                      options={propertyTypes}
                      onChange={(e) => {
                        const newType = e.value;
                        if (newType === "Commercial") {
                          setFieldValue("type", newType);
                          setFieldValue("bedrooms", 0);
                          setFieldValue("openLiving", false);
                        } else {
                          setFieldValue("type", newType);
                        }
                      }}
                      onBlur={handleBlur}
                      placeholder="Select Property Type"
                      showClear
                      className={`w-full ${
                        touched.type && errors.type
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(touched.type && errors.type)}
                      style={
                        touched.type && errors.type
                          ? {
                              border: "1px solid red",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.type && errors.type && (
                      <span className="text-sm text-danger">{errors.type}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="col-span-1">
                  <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Address <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <InputText
                      id="address"
                      name="address"
                      value={values.address}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full ${
                        touched.address && errors.address
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(touched.address && errors.address)}
                      style={{ width: "100%" }}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.address && errors.address && (
                      <span className="text-sm text-danger">
                        {errors.address}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-xs font-medium text-black dark:text-white">
                        Beds
                      </label>
                      <InputNumber
                        id="bedrooms"
                        name="bedrooms"
                        value={values.bedrooms}
                        onValueChange={(e) =>
                          setFieldValue("bedrooms", e.value || 0)
                        }
                        showButtons
                        min={0}
                        disabled={values.type === "Commercial"}
                        className="w-full"
                        inputClassName={`w-full ${values.type === "Commercial" ? "opacity-60 cursor-not-allowed" : ""}`}
                        style={{ width: "100%" }}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium text-black dark:text-white">
                        Baths
                      </label>
                      <InputNumber
                        id="bathrooms"
                        name="bathrooms"
                        value={values.bathrooms}
                        onValueChange={(e) =>
                          setFieldValue("bathrooms", e.value || 0)
                        }
                        showButtons
                        min={0}
                        className="w-full"
                        inputClassName="w-full"
                        style={{ width: "100%" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-span-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-xs font-medium text-black dark:text-white">
                        Parking
                      </label>
                      <InputNumber
                        id="parking"
                        name="parking"
                        value={values.parking}
                        onValueChange={(e) =>
                          setFieldValue("parking", e.value || 0)
                        }
                        showButtons
                        min={0}
                        className="w-full"
                        inputClassName="w-full"
                        style={{ width: "100%" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-span-1">
                  {/* Intentionally left empty to maintain grid alignment */}
                </div>
              </div>

              <div className="sm:col-span-3">
                <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Features
                </label>
                <div className="flex flex-row gap-6">
                  <div className="flex items-center">
                    <label className="flex cursor-pointer select-none items-center">
                      <div className="relative">
                        <Checkbox
                          id="balcony"
                          name="balcony"
                          checked={values.balcony || false}
                          onChange={(e) => setFieldValue("balcony", e.checked)}
                        />
                      </div>
                      <span className="ml-2">Balcony</span>
                    </label>
                  </div>
                  <div className="flex items-center">
                    <label className="flex cursor-pointer select-none items-center">
                      <div className="relative">
                        <Checkbox
                          id="airCon"
                          name="airCon"
                          checked={values.airCon || false}
                          onChange={(e) => setFieldValue("airCon", e.checked)}
                        />
                      </div>
                      <span className="ml-2">Air Conditioning</span>
                    </label>
                  </div>
                  <div className="flex items-center">
                    <label
                      className={`flex cursor-pointer select-none items-center ${values.type === "Commercial" ? "opacity-60" : ""}`}
                    >
                      <div className="relative">
                        <Checkbox
                          id="openLiving"
                          name="openLiving"
                          checked={values.openLiving || false}
                          onChange={(e) =>
                            setFieldValue("openLiving", e.checked)
                          }
                          disabled={values.type === "Commercial"}
                        />
                      </div>
                      <span className="ml-2">Open Living</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4.5">
                <button
                  type="button"
                  onClick={() => resetForm()}
                  className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
                >
                  {isSubmitting ? "Saving..." : "Save"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
};

export default PropertyCreateForm;
