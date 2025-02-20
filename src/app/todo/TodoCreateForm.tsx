"use client";
import React, { useState, useRef } from "react";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";
import Loader from "@/components/common/Loader";

console.log("Amplify outputs:", outputs);
Amplify.configure(outputs);

export declare type TodoCreateFormInputValues = {
  name?: string;
  content?: string;
  account?: string;
  user?: string;
};
interface TodoCreateFormProps {
  onChange?: (fields: any) => void;
  onSubmit?: (fields: any) => void;
  value?: {
    name: string;
    content: string;
    account: string;
    user: string;
  };
}

const validateField = (fieldName: string, value: string) => {
  switch (fieldName) {
    case "name":
      return value.trim() === "" ? "Name is required" : "";
    case "content":
      return value.trim() === "" ? "Content is required" : "";
    case "account":
      return value.trim() === "" ? "Account is required" : "";
    case "user":
      return value.trim() === "" ? "User is required" : "";
    default:
      return "";
  }
};

export function TodoCreateForm({ onChange, onSubmit }: TodoCreateFormProps) {
  const [formValues, setFormValues] = useState<TodoCreateFormInputValues>({
    name: "",
    content: "",
    account: "",
    user: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [touched, setTouched] = useState({
    user: false,
    name: false,
    content: false,
    account: false,
  }); // Track which fields have been touched

  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      user: true,
      name: true,
      content: true,
      account: true,
    });
    const newErrors: Record<string, string> = {};
    Object.keys(formValues).forEach((key) => {
      const error = validateField(
        key,
        formValues[key as keyof TodoCreateFormInputValues] || "",
      );
      if (error) {
        newErrors[key] = error;
      }
    });

    // Update errors state
    setErrors(newErrors);

    // If there are any errors, don't submit
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);
    if (!formValues.name || !formValues.content || !formValues.user) {
      console.error("Please fill in all required fields");
      return;
    }
    if (onSubmit) {
      try {
        onSubmit(formValues);
        setFormValues({
          name: "",
          content: "",
          account: "",
          user: "",
        });
        setTouched({
          user: false,
          name: false,
          content: false,
          account: false,
        });
        setErrors({});
        formRef.current?.reset();
      } catch (error) {
        console.error("Error submitting form:", error);
        return;
      }
    }
    setLoading(false);
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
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
          Todo Registration Form
        </h3>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <form className="flex flex-col gap-5.5 p-6.5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formValues.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("name")}
              />
              {touched.name && errors && "name" in errors && (
                <span className="text-sm text-danger">
                  {errors.name as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Content
              </label>
              <textarea
                name="content"
                value={formValues.content}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("content")}
              ></textarea>
              {touched.name && errors && "content" in errors && (
                <span className="text-sm text-danger">
                  {errors.content as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Account
              </label>
              <input
                type="text"
                name="account"
                value={formValues.account}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("account")}
              />
              {touched.name && errors && "account" in errors && (
                <span className="text-sm text-danger">
                  {errors.account as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                User
              </label>
              <input
                type="text"
                name="user"
                value={formValues.user}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("user")}
              />
              {touched.name && errors && "user" in errors && (
                <span className="text-sm text-danger">
                  {errors.user as string}
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({ name: "", content: "", account: "", user: "" })
              }
              className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
            >
              Clear
            </button>
            <button
              type="submit"
              className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray 
              hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default TodoCreateForm;
