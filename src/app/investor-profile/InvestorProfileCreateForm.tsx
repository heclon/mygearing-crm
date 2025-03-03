"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";

export interface InvestorProfileCreateFormInputValues {
  customerId?: string;
  fullName: string;
  abn?: string;
  email: string;
  mobile: string;
  accountId?: string;
  accountType?: string;
}

interface InvestorProfileCreateFormProps {
  onSubmit: (data: InvestorProfileCreateFormInputValues) => void;
  isLoading?: boolean;
}

const validateField = (fieldName: string, value: any) => {
  switch (fieldName) {
    case "fullName":
      return !value ? "Full name is required" : "";
    case "email":
      return !value ? "Email is required" : "";
    case "mobile":
      return !value ? "Mobile is required" : "";

    default:
      return "";
  }
};

const InvestorProfileCreateForm: React.FC<InvestorProfileCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [formValues, setFormValues] =
    useState<InvestorProfileCreateFormInputValues>({
      fullName: "",
      abn: "",
      mobile: "",
      email: "",
    });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    fullName: false,
    abn: false,
    email: false,
    mobile: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      abn: true,
      email: true,
      mobile: true,
    });

    const newErrors: Record<string, string> = {};
    Object.keys(formValues).forEach((key) => {
      const error = validateField(
        key,
        formValues[key as keyof InvestorProfileCreateFormInputValues],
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
        fullName: "",
        abn: "",
        email: "",
        mobile: "",
      });
      setTouched({
        fullName: false,
        abn: false,
        email: false,
        mobile: false,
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
          Investor Profile Registration Form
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
                Full Name
              </label>
              <InputText
                id="fullName"
                value={formValues.fullName}
                onChange={(e) => {
                  setFormValues({ ...formValues, fullName: e.target.value });
                  setErrors({
                    ...errors,
                    name: validateField("name", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("name")}
                className={getInputClassName("name")}
              />
              {touched.fullName && errors.name && (
                <span className="text-sm text-danger">{errors.name}</span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                ABN
              </label>
              <InputText
                id="abn"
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
                <span className="text-sm text-danger">{errors.lastName}</span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Email
              </label>
              <InputText
                id="email"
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
                Mobile
              </label>
              <InputText
                id="mobile"
                value={formValues.mobile}
                onChange={(e) => {
                  setFormValues({ ...formValues, mobile: e.target.value });
                }}
                className={getInputClassName("mobile")}
              />
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({
                  fullName: "",
                  abn: "",
                  email: "",
                  mobile: "",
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

export default InvestorProfileCreateForm;
