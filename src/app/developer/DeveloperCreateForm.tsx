"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";

export interface DeveloperCreateFormInputValues {
  developerId?: string;
  name: string;
  phone: string;
  email: string;
  website?: string;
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
    default:
      return "";
  }
};

const validateWebsite = (website: string): boolean => {
  if (!website) return true; // Empty websites are valid (optional field)

  // Simple URL validation pattern that requires http:// or https://
  const urlPattern = /^(https?:\/\/)(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/;
  return urlPattern.test(website);
};

const validatePhone = (phone: string): boolean => {
  return /^[0-9]*$/.test(phone);
};

const DeveloperCreateForm: React.FC<DeveloperCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [formValues, setFormValues] = useState<DeveloperCreateFormInputValues>({
    developerId: "",
    name: "",
    phone: "",
    email: "",
    website: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    website: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      phone: true,
      website: true,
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

    // Auto-prefix website with https:// if missing and not empty
    let websiteValue = formValues.website;
    if (websiteValue && !websiteValue.match(/^https?:\/\//)) {
      websiteValue = "https://" + websiteValue;
      setFormValues({ ...formValues, website: websiteValue });
    }

    // Validate website
    const isWebsiteValid = validateWebsite(websiteValue || "");
    if (!isWebsiteValid) {
      setErrors({ ...errors, website: "Please enter a valid website URL" });
      return;
    }

    // Validate phone
    const isPhoneValid = validatePhone(formValues.phone || "");
    if (!isPhoneValid) {
      setErrors({ ...errors, phone: "Please enter a valid phone number" });
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formValues);
      setFormValues({
        developerId: "",
        name: "",
        phone: "",
        email: "",
        website: "",
      });
      setTouched({
        name: false,
        email: false,
        phone: false,
        website: false,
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

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Developer Registration form
        </h3>
      </div>
      {isLoading ? (
        <Loader />
      ) : (
        <form onSubmit={handleSubmit} ref={formRef} className="p-6.5">
          <div className="mb-4.5 grid grid-cols-2 gap-6">
            <div>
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
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Website
              </label>
              <IconField iconPosition="right" className="w-full">
                <InputText
                  type="text"
                  value={formValues.website || ""}
                  onChange={(e) => {
                    setFormValues({ ...formValues, website: e.target.value });
                  }}
                  onBlur={() => handleBlur("website")}
                  className={`w-full ${!validateWebsite(formValues.website || "") ? "p-invalid" : ""}`}
                  placeholder="https://example.com"
                />
                <InputIcon
                  className={`${!validateWebsite(formValues.website || "") ? "pi pi-exclamation-circle text-red-500" : ""}`}
                />
              </IconField>
              {formValues.website && !validateWebsite(formValues.website) && (
                <span className="text-sm  text-danger">
                  Website must start with http:// or https:// and be a valid URL
                </span>
              )}
            </div>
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
              <IconField iconPosition="right" className="w-full">
                <InputText
                  type="text"
                  value={formValues.phone || ""}
                  onChange={(e) => {
                    // Only allow numeric characters
                    const numericValue = e.target.value.replace(/[^0-9]/g, "");
                    setFormValues({ ...formValues, phone: numericValue });
                  }}
                  onBlur={() => handleBlur("phone")}
                  className={`w-full ${!validatePhone(formValues.phone || "") ? "p-invalid" : ""}`}
                  placeholder="Enter phone number"
                />
                <InputIcon
                  className={`${!validatePhone(formValues.phone || "") ? "pi pi-exclamation-circle text-red-500" : ""}`}
                />
              </IconField>
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({
                  name: "",
                  email: "",
                  phone: "",
                  website: "",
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
