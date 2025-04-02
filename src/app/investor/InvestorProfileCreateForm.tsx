"use client";
import React, { useRef } from "react";
import { Formik, Form, FormikProps } from "formik";
import * as Yup from "yup";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import EmailField from "../../components/common/EmailField";
import PhoneNumberField from "../../components/common/PhoneNumberField";

export interface InvestorProfileCreateFormInputValues {
  customerId?: string;
  fullName: string;
  abn?: string;
  email: string;
  mobile: string;
  accountId?: string;
}

interface InvestorProfileCreateFormProps {
  onSubmit: (data: InvestorProfileCreateFormInputValues) => void;
  isLoading?: boolean;
}

const validateABN = (abn: string): boolean => {
  // Remove any non-digit characters
  const cleanABN = abn.replace(/[^0-9]/g, "");

  // ABN must be 11 digits
  if (cleanABN.length !== 11) {
    return false;
  }

  // Convert to array of digits
  const digits = cleanABN.split("").map(Number);

  // Step 1: Subtract 1 from the first digit
  const weightDigits = [...digits];
  weightDigits[0] = weightDigits[0] - 1;

  // Step 2 & 3: Multiply by weights and sum
  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  let sum = 0;

  for (let i = 0; i < 11; i++) {
    sum += weightDigits[i] * weights[i];
  }

  // Step 4 & 5: Check if divisible by 89 (remainder is 0)
  return sum % 89 === 0;
};

// Define validation schema using Yup
const validationSchema = Yup.object().shape({
  fullName: Yup.string()
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters"),
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email format"),
  mobile: Yup.string()
    .required("Mobile is required")
    .min(8, "Mobile number seems too short"),
  abn: Yup.string()
    .required("ABN is required")
    .test("is-valid-abn", "Invalid ABN - please check the number", (value) =>
      value ? validateABN(value) : false,
    ),
});

const InvestorProfileCreateForm: React.FC<InvestorProfileCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const formRef = useRef<HTMLFormElement>(null);

  const initialValues: InvestorProfileCreateFormInputValues = {
    fullName: "",
    abn: "",
    mobile: "",
    email: "",
  };

  const handleFormSubmit = async (
    values: InvestorProfileCreateFormInputValues,
  ) => {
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
          Investor Profile Registration Form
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
          }: FormikProps<InvestorProfileCreateFormInputValues>) => (
            <Form ref={formRef} className="flex flex-col gap-5.5 p-6.5">
              <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
                <div>
                  <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Full Name
                  </label>
                  <InputText
                    id="fullName"
                    name="fullName"
                    value={values.fullName}
                    onChange={handleChange}
                    placeholder={"Enter first name and last name"}
                    onBlur={handleBlur}
                    className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition ${
                      touched.fullName && errors.fullName
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-stroke focus:border-primary active:border-primary dark:border-form-strokedark dark:focus:border-primary"
                    }`}
                    invalid={Boolean(touched.fullName && errors.fullName)}
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.fullName && errors.fullName && (
                      <span className="text-sm text-danger">
                        {errors.fullName}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    ABN
                  </label>
                  <InputText
                    id="abn"
                    name="abn"
                    value={values.abn}
                    onChange={(e) => {
                      // Only allow digits and spaces for ABN
                      const value = e.target.value.replace(/[^\d\s]/g, "");
                      setFieldValue("abn", value);
                    }}
                    onBlur={handleBlur}
                    className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition ${
                      touched.abn && errors.abn
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-stroke focus:border-primary active:border-primary dark:border-form-strokedark dark:focus:border-primary"
                    }`}
                    invalid={Boolean(touched.abn && errors.abn)}
                    maxLength={14} // Allow for spaces (11 digits + potential spaces)
                    placeholder="e.g. 51 824 753 556"
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.abn && errors.abn && (
                      <span className="text-sm text-danger">{errors.abn}</span>
                    )}
                  </div>
                </div>

                <div>
                  <EmailField
                    id="email"
                    label="Email"
                    value={values.email}
                    onChange={(value: string) => setFieldValue("email", value)}
                    onBlur={() => handleBlur("email")}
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

                <div>
                  <PhoneNumberField
                    id="mobile"
                    label="Mobile"
                    value={values.mobile}
                    onChange={(value: string) => setFieldValue("mobile", value)}
                    onBlur={() => handleBlur("mobile")}
                    error={
                      touched.mobile && errors.mobile
                        ? errors.mobile
                        : undefined
                    }
                    className="w-full"
                    keyfilter="num"
                    pt={{
                      root: {
                        className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition ${
                          touched.mobile && errors.mobile
                            ? "border-danger focus:border-danger active:border-danger"
                            : "border-stroke focus:border-primary active:border-primary dark:border-form-strokedark dark:focus:border-primary"
                        }`,
                      },
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4.5">
                <button
                  type="button"
                  className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                  onClick={() => resetForm()}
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

export default InvestorProfileCreateForm;
