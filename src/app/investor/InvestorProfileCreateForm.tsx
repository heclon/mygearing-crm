"use client";
import React, { useState, useRef } from "react";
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

const validateField = (fieldName: string, value: any) => {
  switch (fieldName) {
    case "fullName":
      return !value ? "Full name is required" : "";
    case "email":
      if (value && !/^\S+@\S+\.\S+$/.test(value)) {
        return "Invalid email format";
      }
      return !value ? "Email is required" : "";
    case "mobile":
      if (value && value.length > 0 && value.length < 8) {
        return "Mobile number seems too short";
      }
      return !value ? "Mobile is required" : "";
    case "abn":
      if (!value) {
        return "ABN is required";
      }
      return validateABN(value) ? "" : "Invalid ABN - please check the number";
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
    w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition`;

  type TouchedState = {
    [K in keyof Omit<
      InvestorProfileCreateFormInputValues,
      "customerId" | "accountId"
    >]: boolean;
  } & { agencyId: boolean };

  const handleStringChange = (
    fieldName: keyof Omit<TouchedState, "agencyId">,
    value: string,
  ) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
    if (touched[fieldName]) {
      // Only validate fields that validateField can handle
      if (
        fieldName === "fullName" ||
        fieldName === "abn" ||
        fieldName === "email" ||
        fieldName === "mobile"
      ) {
        const error = validateField(fieldName, value);
        setErrors((prev) => ({ ...prev, [fieldName]: error }));
      }
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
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
                    fullName: validateField("fullName", e.target.value),
                  });
                }}
                onBlur={() => handleBlur("fullName")}
                className={getInputClassName("fullName")}
                invalid={Boolean(touched.fullName && errors.fullName)}
              />
              <div className="mt-1 min-h-[24px]">
                {touched.fullName && errors.fullName && (
                  <span className="text-sm text-danger">{errors.fullName}</span>
                )}
              </div>
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                ABN
              </label>
              <InputText
                id="abn"
                value={formValues.abn}
                onChange={(e) => {
                  // Only allow digits and spaces for ABN
                  const value = e.target.value.replace(/[^\d\s]/g, "");
                  setFormValues({ ...formValues, abn: value });
                  setErrors({
                    ...errors,
                    abn: validateField("abn", value),
                  });
                }}
                onBlur={() => handleBlur("abn")}
                className={getInputClassName("abn")}
                maxLength={14} // Allow for spaces (11 digits + potential spaces)
                placeholder="e.g. 51 824 753 556"
                invalid={Boolean(touched.abn && errors.abn)}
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
                value={formValues.email || ""}
                onChange={(value: string) => handleStringChange("email", value)}
                onBlur={() => handleBlur("email")}
                error={touched.email ? errors.email : undefined}
                className={`w-full`}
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
                value={formValues.mobile || ""}
                onChange={(value: string) =>
                  handleStringChange("mobile", value)
                }
                onBlur={() => handleBlur("mobile")}
                error={touched.mobile ? errors.mobile : undefined}
                className={`w-full`}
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
              onClick={() => {
                setFormValues({
                  fullName: "",
                  abn: "",
                  email: "",
                  mobile: "",
                });
                setErrors({});
                setTouched({
                  fullName: false,
                  abn: false,
                  email: false,
                  mobile: false,
                });
              }}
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
