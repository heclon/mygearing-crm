"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";

export interface InvestorProfileCreateFormInputValues {
  userId?: string;
  name?: string;
  lastName?: string;
  email?: string;
  mobile?: string;
  profilePicture?: string;
  role?: "ADMINISTRATORS" | "MANAGERS" | "AGENTS" | "CUSTOMERS";
  accountId?: string;
  // Account fields
  accountName?: string;
  accountEmail?: string;
  accountPhone?: string;
  accountMobile?: string;
  abn?: string;
  remainingCredits?: number;
}

interface InvestorProfileCreateFormProps {
  onSubmit: (data: InvestorProfileCreateFormInputValues) => void;
  isLoading?: boolean;
}

const roleTypes = [
  { label: "Administrator", value: "ADMINISTRATORS" },
  { label: "Manager", value: "MANAGERS" },
  { label: "Agent", value: "AGENTS" },
  { label: "Customer", value: "CUSTOMERS" },
];

const validateField = (fieldName: string, value: any) => {
  switch (fieldName) {
    case "name":
      return !value ? "First Name is required" : "";
    case "lastName":
      return !value ? "Last Name is required" : "";
    case "email":
      return !value ? "Email is required" : "";
    case "role":
      return !value ? "Role is required" : "";
    case "accountName":
      return !value ? "Account Name is required" : "";
    case "accountEmail":
      return !value ? "Account Email is required" : "";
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
      name: "",
      lastName: "",
      email: "",
      mobile: "",
      role: "CUSTOMERS",
      accountName: "",
      accountEmail: "",
      accountPhone: "",
      accountMobile: "",
      abn: "",
    });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    lastName: false,
    email: false,
    mobile: false,
    role: false,
    accountName: false,
    accountEmail: false,
    accountPhone: false,
    accountMobile: false,
    abn: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      lastName: true,
      email: true,
      mobile: true,
      role: true,
      accountName: true,
      accountEmail: true,
      accountPhone: true,
      accountMobile: true,
      abn: true,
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
        name: "",
        lastName: "",
        email: "",
        mobile: "",
        role: "CUSTOMERS",
        accountName: "",
        accountEmail: "",
        accountPhone: "",
        accountMobile: "",
        abn: "",
      });
      setTouched({
        name: false,
        lastName: false,
        email: false,
        mobile: false,
        role: false,
        accountName: false,
        accountEmail: false,
        accountPhone: false,
        accountMobile: false,
        abn: false,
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
                First Name
              </label>
              <InputText
                id="name"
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
                Last Name
              </label>
              <InputText
                id="lastName"
                value={formValues.lastName}
                onChange={(e) => {
                  setFormValues({ ...formValues, lastName: e.target.value });
                  setErrors({
                    ...errors,
                    lastName: validateField("lastName", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("lastName")}
                className={getInputClassName("lastName")}
              />
              {touched.lastName && errors.lastName && (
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

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Role
              </label>
              <Dropdown
                id="role"
                value={formValues.role}
                options={roleTypes}
                onChange={(e) => {
                  setFormValues({ ...formValues, role: e.value });
                  setErrors({
                    ...errors,
                    role: validateField("role", e.value),
                  });
                }}
                onBlur={() => handleBlur("role")}
                placeholder="Select Role"
              />
              {touched.role && errors.role && (
                <span className="text-sm text-danger">{errors.role}</span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Account Name
              </label>
              <InputText
                id="accountName"
                value={formValues.accountName}
                onChange={(e) => {
                  setFormValues({ ...formValues, accountName: e.target.value });
                  setErrors({
                    ...errors,
                    accountName: validateField("accountName", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("accountName")}
                className={getInputClassName("accountName")}
              />
              {touched.accountName && errors.accountName && (
                <span className="text-sm text-danger">
                  {errors.accountName}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Account Email
              </label>
              <InputText
                id="accountEmail"
                value={formValues.accountEmail}
                onChange={(e) => {
                  setFormValues({
                    ...formValues,
                    accountEmail: e.target.value,
                  });
                  setErrors({
                    ...errors,
                    accountEmail: validateField("accountEmail", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("accountEmail")}
                className={getInputClassName("accountEmail")}
              />
              {touched.accountEmail && errors.accountEmail && (
                <span className="text-sm text-danger">
                  {errors.accountEmail}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Account Phone
              </label>
              <InputText
                id="accountPhone"
                value={formValues.accountPhone}
                onChange={(e) => {
                  setFormValues({
                    ...formValues,
                    accountPhone: e.target.value,
                  });
                }}
                className={getInputClassName("accountPhone")}
              />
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
                }}
                className={getInputClassName("abn")}
              />
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({
                  name: "",
                  lastName: "",
                  email: "",
                  mobile: "",
                  role: "CUSTOMERS",
                  accountName: "",
                  accountEmail: "",
                  accountPhone: "",
                  accountMobile: "",
                  abn: "",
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
