"use client";
import React, { useRef } from "react";
import { Formik, Form, FormikProps } from "formik";
import * as Yup from "yup";
import Loader from "../../components/common/Loader/index";
import EmailField from "../../components/common/EmailField";
import PhoneNumberField from "../../components/common/PhoneNumberField";
import ABNInput from "../../components/common/ABNInput";
import { Checkbox } from "primereact/checkbox";
import { InputText } from "primereact/inputtext";
import { agencyValidationSchema } from "@/utils/validationSchemas";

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

const AgencyCreateForm: React.FC<AgencyCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const formRef = useRef<HTMLFormElement>(null);

  const initialValues: AgencyCreateFormInputValues = {
    name: "",
    email: "",
    abn: "",
    phone: "",
    address: "",
    isBranch: false,
  };

  const handleFormSubmit = async (values: AgencyCreateFormInputValues) => {
    try {
      await onSubmit(values);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Agency Registration Form
        </h3>
      </div>
      {isLoading ? (
        <Loader />
      ) : (
        <Formik
          initialValues={initialValues}
          validationSchema={agencyValidationSchema}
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
          }: FormikProps<AgencyCreateFormInputValues>) => (
            <Form ref={formRef} className="flex flex-col gap-5.5 p-6.5">
              <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
                {/* Agency Name */}
                <div className="field">
                  <label
                    htmlFor="name"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Agency Name <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter agency name"
                    className={`w-full ${
                      touched.name && errors.name
                        ? "p-invalid border-danger"
                        : "border-stroke"
                    }`}
                    style={
                      touched.name && errors.name
                        ? {
                            border: "1px solid red",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.name && errors.name && (
                      <span className="text-sm text-danger">{errors.name}</span>
                    )}
                  </div>
                </div>

                {/* Email Field */}
                <div className="field">
                  <EmailField
                    id="email"
                    label="Email"
                    value={values.email}
                    onChange={(value: string) => setFieldValue("email", value)}
                    onBlur={() => handleBlur("email")}
                    placeholder="Enter email address"
                    error={
                      touched.email && errors.email ? errors.email : undefined
                    }
                    className="w-full"
                    pt={{
                      root: {
                        className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition ${
                          touched.email && errors.email
                            ? "border-danger focus:border-danger active:border-danger"
                            : "border-stroke focus:border-primary active:border-primary dark:border-form-strokedark dark:focus:border-primary"
                        }`,
                      },
                    }}
                  />
                </div>

                {/* ABN Field */}
                <ABNInput
                  id="abn"
                  label="ABN"
                  value={values.abn}
                  onChange={(value) => setFieldValue("abn", value)}
                  onBlur={() => handleBlur("abn")}
                  error={touched.abn && errors.abn ? errors.abn : undefined}
                  className="w-full"
                  required
                  placeholder="Enter ABN (11 digits)"
                />

                {/* Phone Field */}
                <div className="field">
                  <PhoneNumberField
                    id="phone"
                    label="Phone"
                    value={values.phone}
                    onChange={(value: string) => setFieldValue("phone", value)}
                    onBlur={() => handleBlur("phone")}
                    placeholder="Enter phone number"
                    error={
                      touched.phone && errors.phone ? errors.phone : undefined
                    }
                    className="w-full"
                    pt={{
                      root: {
                        className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition ${
                          touched.phone && errors.phone
                            ? "border-danger focus:border-danger active:border-danger"
                            : "border-stroke focus:border-primary active:border-primary dark:border-form-strokedark dark:focus:border-primary"
                        }`,
                      },
                    }}
                  />
                </div>

                {/* Address Field */}
                <div className="field sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Address <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="address"
                    name="address"
                    value={values.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full ${
                      touched.address && errors.address
                        ? "p-invalid border-danger"
                        : "border-stroke"
                    }`}
                    style={
                      touched.address && errors.address
                        ? {
                            border: "1px solid red",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                    placeholder="Enter agency address"
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.address && errors.address && (
                      <span className="text-sm text-danger">
                        {errors.address}
                      </span>
                    )}
                  </div>
                </div>

                {/* Is Branch Checkbox */}
                <div className="field flex items-center gap-2 sm:col-span-2">
                  <Checkbox
                    inputId="isBranch"
                    name="isBranch"
                    checked={values.isBranch}
                    onChange={(e) => setFieldValue("isBranch", e.checked)}
                  />
                  <label
                    htmlFor="isBranch"
                    className="text-sm font-medium text-black dark:text-white"
                  >
                    Is Branch?
                  </label>
                </div>
              </div>

              {/* Form Buttons */}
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

export default AgencyCreateForm;
