"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Checkbox } from "primereact/checkbox";

export interface AgencyCreateFormInputValues {
  agencyId?: string;
  name: string;
  email: string;
  abn: string;
  phone: string;
  address?: string;
  isBranch: boolean;
}

interface AgencyCreateFormProps {
  onSubmit: (data: AgencyCreateFormInputValues) => void;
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
    case "abn":
      return !value ? "ABN is required" : "";
    case "phone":
      return !value ? "Phone is required" : "";
    default:
      return "";
  }
};

const AgencyCreateForm: React.FC<AgencyCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [formValues, setFormValues] = useState<AgencyCreateFormInputValues>({
    name: "",
    email: "",
    abn: "",
    phone: "",
    address: "",
    isBranch: false,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    abn: false,
    phone: false,
    address: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      abn: true,
      phone: true,
      address: true,
    });

    const newErrors: Record<string, string> = {};
    Object.keys(formValues).forEach((key) => {
      const error = validateField(
        key,
        formValues[key as keyof AgencyCreateFormInputValues],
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
        name: "",
        email: "",
        abn: "",
        phone: "",
        address: "",
        isBranch: false,
      });
      setTouched({
        name: false,
        email: false,
        abn: false,
        phone: false,
        address: false,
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
      <div className="border-b border-stroke px-6.5 py-3 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Agency Registration Form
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
          <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Agency Name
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
                Email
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
                ABN
              </label>
              <InputText
                value={formValues.abn}
                onChange={(e) => {
                  setFormValues({ ...formValues, abn: e.target.value });
                  setErrors({
                    ...errors,
                    abn: validateField("abn", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("abn")}
                className={getInputClassName("abn")}
              />
              {touched.abn && errors.abn && (
                <span className="text-sm text-danger">{errors.abn}</span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Phone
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

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Address
              </label>
              <InputTextarea
                value={formValues.address}
                onChange={(e) => {
                  setFormValues({ ...formValues, address: e.target.value });
                }}
                rows={3}
                className={getInputClassName("address")}
              />
            </div>

            <div className="flex items-center">
              <label className="flex cursor-pointer select-none items-center">
                <Checkbox
                  checked={formValues.isBranch}
                  onChange={(e) =>
                    setFormValues({
                      ...formValues,
                      isBranch: e.checked || false,
                    })
                  }
                />
                <span className="ml-2">Is Branch Office</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({
                  name: "",
                  email: "",
                  abn: "",
                  phone: "",
                  address: "",
                  isBranch: false,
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

export default AgencyCreateForm;
