"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";

export interface DeveloperCreateFormInputValues {
  developerId?: string;
  name: string;
  description?: string;
  phone: string;
  email: string;
  website?: string;
  foundedYear?: number;
  active: boolean;
  logoUrl?: string;
}

interface DeveloperCreateFormProps {
  onSubmit: (data: DeveloperCreateFormInputValues) => void;
  isLoading?: boolean;
}

const validateField = (fieldName: string, value: any) => {
  switch (fieldName) {
    case "name":
      return !value ? "Name is required" : "";
    case "email":
      return !value
        ? "Email is required"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Invalid email format"
          : "";
    case "phone":
      return !value ? "Phone is required" : "";
    case "foundedYear":
      if (!value) return "";
      const year = parseInt(value);
      const currentYear = new Date().getFullYear();
      return isNaN(year) || year < 1800 || year > currentYear
        ? `Year must be between 1800 and ${currentYear}`
        : "";
    default:
      return "";
  }
};

const DeveloperCreateForm: React.FC<DeveloperCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [formValues, setFormValues] = useState<DeveloperCreateFormInputValues>({
    developerId: "",
    name: "",
    description: "",
    phone: "",
    email: "",
    website: "",
    foundedYear: undefined,
    active: true,
    logoUrl: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
  };

  const getInputClassName = (field: string) => {
    return `w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
      touched[field as keyof typeof touched] && errors[field]
        ? "border-danger"
        : "border-stroke"
    }`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      phone: true,
    });

    const newErrors: Record<string, string> = {};
    Object.keys(formValues).forEach((key) => {
      const error = validateField(
        key,
        formValues[key as keyof DeveloperCreateFormInputValues],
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
        developerId: "",
        name: "",
        description: "",
        phone: "",
        email: "",
        website: "",
        foundedYear: undefined,
        active: true,
        logoUrl: "",
      });
      setTouched({
        name: false,
        email: false,
        phone: false,
      });
      setErrors({});
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Create Developer
        </h3>
      </div>
      {isLoading ? (
        <div className="flex h-60 items-center justify-center">
          <Loader />
        </div>
      ) : (
        <form onSubmit={handleSubmit} ref={formRef} className="p-6.5">
          <div className="mb-4.5">
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Company Name <span className="text-danger">*</span>
            </label>
            <InputText
              value={formValues.name}
              onChange={(e) => {
                setFormValues({ ...formValues, name: e.target.value });
                setErrors({
                  ...errors,
                  name: validateField("name", e.target.value),
                });
              }}
              onBlur={() => handleBlur("name")}
              className={getInputClassName("name")}
            />
            {touched.name && errors.name && (
              <span className="text-sm text-danger">{errors.name}</span>
            )}
          </div>

          <div className="mb-4.5">
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Description
            </label>
            <InputText
              value={formValues.description}
              onChange={(e) => {
                setFormValues({ ...formValues, description: e.target.value });
              }}
              className={getInputClassName("description")}
            />
          </div>

          <div className="mb-4.5 grid grid-cols-2 gap-6">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Email <span className="text-danger">*</span>
              </label>
              <InputText
                value={formValues.email}
                onChange={(e) => {
                  setFormValues({ ...formValues, email: e.target.value });
                  setErrors({
                    ...errors,
                    email: validateField("email", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("email")}
                className={getInputClassName("email")}
              />
              {touched.email && errors.email && (
                <span className="text-sm text-danger">{errors.email}</span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Phone <span className="text-danger">*</span>
              </label>
              <InputText
                value={formValues.phone}
                onChange={(e) => {
                  setFormValues({ ...formValues, phone: e.target.value });
                  setErrors({
                    ...errors,
                    phone: validateField("phone", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("phone")}
                className={getInputClassName("phone")}
              />
              {touched.phone && errors.phone && (
                <span className="text-sm text-danger">{errors.phone}</span>
              )}
            </div>
          </div>

          <div className="mb-4.5 grid grid-cols-2 gap-6">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Website
              </label>
              <InputText
                value={formValues.website}
                onChange={(e) => {
                  setFormValues({ ...formValues, website: e.target.value });
                }}
                className={getInputClassName("website")}
              />
            </div>
          </div>

          <div className="mb-4.5">
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Logo URL
            </label>
            <InputText
              value={formValues.logoUrl}
              onChange={(e) => {
                setFormValues({ ...formValues, logoUrl: e.target.value });
              }}
              className={getInputClassName("logoUrl")}
            />
          </div>

          <div className="mb-6 flex items-center">
            <label className="flex cursor-pointer select-none items-center">
              <div className="relative">
                <Checkbox
                  checked={formValues.active}
                  onChange={(e) =>
                    setFormValues({
                      ...formValues,
                      active: e.checked || false,
                    })
                  }
                />
              </div>
              <span className="ml-2">Active Developer</span>
            </label>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({
                  name: "",
                  email: "",
                  phone: "",
                  description: "",
                  website: "",
                  foundedYear: undefined,
                  active: true,
                  logoUrl: "",
                })
              }
              className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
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

export default DeveloperCreateForm;
