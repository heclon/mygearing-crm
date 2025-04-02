"use client";
import React, { useState, useRef } from "react";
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

const validateField = (fieldName: string, value: any) => {
  switch (fieldName) {
    case "type":
      return !value ? "Type is required" : "";
    case "address":
      return !value ? "Address is required" : "";
    case "value":
      return value === undefined || value < 0 ? "Value is required" : "";
    default:
      return "";
  }
};

const PropertyCreateForm: React.FC<PropertyCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [formValues, setFormValues] = useState<PropertyCreateFormInputValues>({
    propertyId: "",
    type: "House",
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
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    type: false,
    address: false,
    value: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      type: true,
      address: true,
      value: true,
    });

    const newErrors: Record<string, string> = {};
    Object.keys(formValues).forEach((key) => {
      const error = validateField(
        key,
        formValues[key as keyof PropertyCreateFormInputValues],
      );
      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formValues);
      setFormValues({
        propertyId: "",
        type: "House",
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
      });
      setTouched({
        type: false,
        address: false,
        value: false,
      });
      setErrors({});
      formRef.current?.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBlur = (fieldName: string) => {
    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));
  };

  const getInputClassName = (fieldName: string) => `
    w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition
    ${
      touched[fieldName as keyof typeof touched] &&
      errors[fieldName as keyof typeof errors]
        ? "border-danger focus:border-danger active:border-danger"
        : "border-stroke focus:border-primary active:border-primary dark:border-form-strokedark dark:focus:border-primary"
    }
  `;

  const fieldStyle = {
    width: "100%",
    maxWidth: "100%",
  };

  const dropdownStyle = {
    width: "100%",
    display: "block",
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Property Registration Form
        </h3>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <form
          ref={formRef}
          className="flex flex-col gap-5.5 p-6.5"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Value (AUD)
              </label>
              <div style={fieldStyle}>
                <InputNumber
                  value={formValues.value}
                  onValueChange={(e) => {
                    setFormValues({ ...formValues, value: e.value || 0 });
                    setErrors({
                      ...errors,
                      value: validateField("value", e.value),
                    });
                  }}
                  mode="currency"
                  currency="AUD"
                  locale="en-AU"
                  className="w-full"
                  inputClassName="w-full"
                  style={{ width: "100%" }}
                />
              </div>
              {touched.value && errors.value && (
                <span className="text-sm text-danger">{errors.value}</span>
              )}
            </div>

            <div className="col-span-3">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Address
              </label>
              <div style={fieldStyle}>
                <InputText
                  value={formValues.address}
                  onChange={(e) => {
                    setFormValues({ ...formValues, address: e.target.value });
                    setErrors({
                      ...errors,
                      address: validateField("address", e.target.value),
                    });
                  }}
                  onBlur={() => handleBlur("address")}
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </div>
              {touched.address && errors.address && (
                <span className="text-sm text-danger">{errors.address}</span>
              )}
            </div>

            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Size (m²)
              </label>
              <div style={fieldStyle}>
                <InputNumber
                  value={formValues.sizeSquareMeters}
                  onValueChange={(e) =>
                    setFormValues({
                      ...formValues,
                      sizeSquareMeters: e.value || 0,
                    })
                  }
                  min={0}
                  suffix=" m²"
                  className="w-full"
                  inputClassName="w-full"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Property Type
              </label>
              <Dropdown
                id="name"
                value={formValues.type}
                options={propertyTypes}
                onChange={(e) => {
                  const newType = e.value;
                  if (newType === "Commercial") {
                    setFormValues({
                      ...formValues,
                      type: newType,
                      bedrooms: 0,
                      openLiving: false,
                    });
                  } else {
                    setFormValues({ ...formValues, type: newType });
                  }
                  setErrors({
                    ...errors,
                    name: validateField("name", e.value),
                  });
                }}
                onBlur={() => handleBlur("type")}
                placeholder="Select Membership Type"
                // className="w-full"
              />
              {touched.type && errors.name && (
                <span className="text-sm text-danger">{errors.name}</span>
              )}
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
                    value={formValues.bedrooms}
                    onValueChange={(e) =>
                      setFormValues({ ...formValues, bedrooms: e.value || 0 })
                    }
                    showButtons
                    min={0}
                    disabled={formValues.type === "Commercial"}
                    className="w-full"
                    inputClassName={`w-full ${formValues.type === "Commercial" ? "opacity-60 cursor-not-allowed" : ""}`}
                    style={{ width: "100%" }}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-medium text-black dark:text-white">
                    Baths
                  </label>
                  <InputNumber
                    value={formValues.bathrooms}
                    onValueChange={(e) =>
                      setFormValues({ ...formValues, bathrooms: e.value || 0 })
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
                    value={formValues.parking}
                    onValueChange={(e) =>
                      setFormValues({ ...formValues, parking: e.value || 0 })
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
                      checked={formValues.balcony || false}
                      onChange={(e) =>
                        setFormValues({ ...formValues, balcony: e.checked })
                      }
                    />
                  </div>
                  <span className="ml-2">Balcony</span>
                </label>
              </div>
              <div className="flex items-center">
                <label className="flex cursor-pointer select-none items-center">
                  <div className="relative">
                    <Checkbox
                      checked={formValues.airCon || false}
                      onChange={(e) =>
                        setFormValues({ ...formValues, airCon: e.checked })
                      }
                    />
                  </div>
                  <span className="ml-2">Air Conditioning</span>
                </label>
              </div>
              <div className="flex items-center">
                <label
                  className={`flex cursor-pointer select-none items-center ${formValues.type === "Commercial" ? "opacity-60" : ""}`}
                >
                  <div className="relative">
                    <Checkbox
                      checked={formValues.openLiving || false}
                      onChange={(e) =>
                        setFormValues({
                          ...formValues,
                          openLiving: e.checked,
                        })
                      }
                      disabled={formValues.type === "Commercial"}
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
              onClick={() =>
                setFormValues({
                  propertyId: "",
                  type: "House",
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
                })
              }
              className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
              Clear
            </button>
            <button
              type="submit"
              className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default PropertyCreateForm;
