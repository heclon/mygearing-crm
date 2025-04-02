"use client";
import React, { useState, useRef } from "react";
import Loader from "../../components/common/Loader/index";
import EmailField from "../../components/common/EmailField";
import PhoneNumberField from "../../components/common/PhoneNumberField";
import { Checkbox, CheckboxChangeEvent } from "primereact/checkbox";

export interface AgencyCreateFormInputValues {
  agencyId?: string;
  name: string;
  email: string;
  abn: string;
  phone: string;
  address?: string;
  isBranch: boolean;
}

// Define a type for the touched state matching the form values keys
type TouchedState = {
  [K in keyof Omit<AgencyCreateFormInputValues, "agencyId">]: boolean;
};

interface AgencyCreateFormProps {
  onSubmit: (data: AgencyCreateFormInputValues) => void;
  isLoading?: boolean;
}

// Updated validation logic
const validateField = (
  fieldName:
    | keyof Omit<
        AgencyCreateFormInputValues,
        "agencyId" | "isBranch" | "address"
      >
    | "phone",
  value: string,
): string => {
  switch (fieldName) {
    case "name":
      return !value ? "Name is required" : "";
    case "email":
      if (!value) return "Email is required";
      return !/^\S+@\S+\.\S+$/.test(value) ? "Invalid email format" : "";
    case "abn":
      return !value ? "ABN is required" : "";
    case "phone":
      if (!value) return "Phone is required";
      // Basic phone validation (length example)
      return value.length < 8 ? "Phone number seems too short" : "";
    default:
      // This should ideally not be reached for validated fields, but returns empty string otherwise.
      // The type assertion `fieldName as string` is safe here due to the function signature.
      console.warn(`Validation not defined for field: ${fieldName as string}`);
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
  const [touched, setTouched] = useState<TouchedState>({
    name: false,
    email: false,
    abn: false,
    phone: false,
    address: false,
    isBranch: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched on submit
    const allTouched = Object.keys(touched).reduce((acc, key) => {
      if (key in touched) {
        acc[key as keyof TouchedState] = true;
      }
      return acc;
    }, {} as TouchedState);
    setTouched(allTouched);

    // Validate all fields
    const newErrors: Record<string, string> = {};
    let hasErrors = false;
    // Explicitly iterate over keys that need validation
    const fieldsToValidate: Array<
      | keyof Omit<
          AgencyCreateFormInputValues,
          "agencyId" | "isBranch" | "address"
        >
      | "phone"
    > = ["name", "email", "abn", "phone"];

    fieldsToValidate.forEach((key) => {
      const error = validateField(key, formValues[key] || ""); // Pass empty string if undefined/null
      if (error) {
        newErrors[key] = error;
        hasErrors = true;
      }
    });
    setErrors(newErrors);

    if (hasErrors) {
      return; // Stop submission if validation errors exist
    }

    setLoading(true);
    try {
      await onSubmit(formValues);
      // Reset form on successful submission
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
        isBranch: false,
      });
      setErrors({});
      formRef.current?.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  // Combined handler for blur and validation
  const handleBlur = (fieldName: keyof TouchedState) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    // Validate the specific field on blur if it has a validator
    if (fieldName !== "isBranch" && fieldName !== "address") {
      const error = validateField(fieldName, formValues[fieldName] || "");
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  // Generic handler for input changes (string type)
  const handleStringChange = (
    fieldName: keyof Omit<TouchedState, "isBranch">,
    value: string,
  ) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
    // Re-validate the field if it has been touched
    if (touched[fieldName] && fieldName !== "address") {
      // Don't validate optional address on change
      const error = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  // Handler for checkbox change
  const handleCheckboxChange = (
    fieldName: "isBranch",
    e: CheckboxChangeEvent,
  ) => {
    const value = e.checked ?? false;
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
    // Clear potential error if checkbox is touched (though unlikely needed)
    if (touched[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: "" }));
    }
  };

  // Specific handler for address field change - simplified for text input
  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleStringChange("address", e.target.value);
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Agency Registration Form
        </h3>
      </div>
      {loading || isLoading ? (
        <Loader />
      ) : (
        <form
          ref={formRef}
          className="flex flex-col gap-5.5 p-6.5"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
            {/* Agency Name */}
            <div className="field">
              <label
                htmlFor="agencyName"
                className="mb-3 block text-sm font-medium text-black dark:text-white"
              >
                Agency Name <span className="text-red-500">*</span>
              </label>
              <input
                id="agencyName"
                type="text"
                value={formValues.name}
                onChange={(e) => handleStringChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                required
                className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${touched.name && errors.name ? "p-invalid border-red-500" : "border-stroke"}`}
              />
              {touched.name && errors.name && (
                <small className="p-error mt-1 block text-red-500">
                  {errors.name}
                </small>
              )}
            </div>

            {/* Email Field */}
            <EmailField
              id="email"
              label="Email"
              value={formValues.email}
              onChange={(value: string) => handleStringChange("email", value)} // Explicit type
              onBlur={() => handleBlur("email")}
              required
              error={touched.email ? errors.email : undefined} // Only show error if touched
              className="w-full"
              pt={{
                // Pass styles directly, error class handled internally by EmailField
                root: {
                  className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary border-stroke`,
                },
              }}
            />

            {/* ABN Field */}
            <div className="field">
              <label
                htmlFor="abn"
                className="mb-3 block text-sm font-medium text-black dark:text-white"
              >
                ABN <span className="text-red-500">*</span>
              </label>
              <input
                id="abn"
                type="text"
                value={formValues.abn}
                onChange={(e) => handleStringChange("abn", e.target.value)}
                onBlur={() => handleBlur("abn")}
                required
                className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${touched.abn && errors.abn ? "p-invalid border-red-500" : "border-stroke"}`}
              />
              {touched.abn && errors.abn && (
                <small className="p-error mt-1 block text-red-500">
                  {errors.abn}
                </small>
              )}
            </div>

            {/* Phone Field */}
            <PhoneNumberField
              id="phone"
              label="Phone"
              value={formValues.phone}
              onChange={(value: string) => handleStringChange("phone", value)} // Explicit type
              onBlur={() => handleBlur("phone")}
              required
              error={touched.phone ? errors.phone : undefined}
              className="w-full"
              pt={{
                root: {
                  className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary border-stroke`,
                },
              }}
            />

            {/* Address Field */}
            <div className="field sm:col-span-2">
              <label
                htmlFor="address"
                className="mb-3 block text-sm font-medium text-black dark:text-white"
              >
                Address (Optional)
              </label>
              <input
                id="address"
                type="text"
                value={formValues.address || ""}
                onChange={handleAddressChange}
                placeholder="Enter agency address"
                className={`w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary`}
              />
            </div>

            {/* Is Branch Checkbox */}
            <div className="field flex items-center gap-2 sm:col-span-2">
              <Checkbox
                inputId="isBranch"
                checked={formValues.isBranch}
                onChange={(e: CheckboxChangeEvent) =>
                  handleCheckboxChange("isBranch", e)
                } // Explicit type
                className={`${touched.isBranch && errors.isBranch ? "p-invalid" : ""}`}
              />
              <label
                htmlFor="isBranch"
                className="text-sm font-medium text-black dark:text-white"
              >
                Is Branch?
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading || isLoading}
              className="rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading || isLoading ? "Saving..." : "Register Agency"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AgencyCreateForm;
