"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";

export interface DeveloperCreateFormInputValues {
  developerId?: string;
  name?: string;
  account?: string;
  email?: string;
  phone?: string;
}

interface DeveloperCreateFormProps {
  onSubmit: (data: DeveloperCreateFormInputValues) => void;
  isLoading?: boolean;
}

const validateField = (fieldName: string, value: any) => {
  switch (fieldName) {
    case "name":
      return !value ? "Company name is required" : "";
    case "email":
      return value && !/\S+@\S+\.\S+/.test(value) ? "Email is invalid" : "";
    default:
      return "";
  }
};

const DeveloperCreateForm: React.FC<DeveloperCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [formValues, setFormValues] = useState<DeveloperCreateFormInputValues>({
    developerId: "",
    name: "",
    account: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    email: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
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
        account: "",
        email: "",
        phone: "",
      });
      setTouched({
        name: false,
        email: false,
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

  const fieldStyle = {
    width: "100%",
    maxWidth: "100%",
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Developer Registration Form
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
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Company Name
              </label>
              <div style={fieldStyle}>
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
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </div>
              {touched.name && errors.name && (
                <span className="text-sm text-danger">{errors.name}</span>
              )}
            </div>

            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Account ID
              </label>
              <div style={fieldStyle}>
                <InputText
                  value={formValues.account}
                  onChange={(e) => {
                    setFormValues({ ...formValues, account: e.target.value });
                  }}
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Email
              </label>
              <div style={fieldStyle}>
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
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </div>
              {touched.email && errors.email && (
                <span className="text-sm text-danger">{errors.email}</span>
              )}
            </div>

            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Phone
              </label>
              <div style={fieldStyle}>
                <InputText
                  value={formValues.phone}
                  onChange={(e) => {
                    setFormValues({ ...formValues, phone: e.target.value });
                  }}
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({
                  developerId: "",
                  name: "",
                  account: "",
                  email: "",
                  phone: "",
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
