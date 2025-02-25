"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";

export interface MembershipCreateFormInputValues {
  membershipId?: string;
  name?: "INVESTOR" | "AGENCY" | "BUSINESS";
  priceAUD?: number;
  credits?: number;
}

interface MembershipCreateFormProps {
  onSubmit: (data: MembershipCreateFormInputValues) => void;
  isLoading?: boolean;
}

const membershipTypes = [
  { label: "Investor", value: "INVESTOR" },
  { label: "Agency", value: "AGENCY" },
  { label: "Business", value: "BUSINESS" },
];

const validateField = (fieldName: string, value: any) => {
  switch (fieldName) {
    case "name":
      return !value ? "Type is required" : "";
    case "priceAUD":
      return value === undefined || value < 0 ? "Price is required" : "";
    case "credits":
      return value === undefined || value < 0 ? "Credits is required" : "";
    default:
      return "";
  }
};

const MembershipCreateForm: React.FC<MembershipCreateFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [formValues, setFormValues] = useState<MembershipCreateFormInputValues>(
    {
      name: "INVESTOR",
      priceAUD: 0,
      credits: 0,
    },
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    priceAUD: false,
    credits: false,
  });

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      priceAUD: true,
      credits: true,
    });

    const newErrors: Record<string, string> = {};
    Object.keys(formValues).forEach((key) => {
      const error = validateField(
        key,
        formValues[key as keyof MembershipCreateFormInputValues],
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
        name: "INVESTOR",
        priceAUD: 0,
        credits: 0,
      });
      setTouched({
        name: false,
        priceAUD: false,
        credits: false,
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
          Membership Registration Form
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
                Type
              </label>
              <Dropdown
                id="name"
                value={formValues.name}
                options={membershipTypes}
                onChange={(e) => {
                  setFormValues({ ...formValues, name: e.value });
                  setErrors({
                    ...errors,
                    name: validateField("name", e.value),
                  });
                }}
                onBlur={() => handleBlur("name")}
                placeholder="Select Membership Type"
                // className={getInputClassName("name")}
              />
              {touched.name && errors.name && (
                <span className="text-sm text-danger">{errors.name}</span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Price (AUD)
              </label>
              <InputNumber
                id="priceAUD"
                value={formValues.priceAUD}
                onValueChange={(e) => {
                  setFormValues({ ...formValues, priceAUD: e.value || 0 });
                  setErrors({
                    ...errors,
                    priceAUD: validateField("priceAUD", e.value),
                  });
                }}
                onBlur={() => handleBlur("priceAUD")}
                mode="currency"
                currency="AUD"
                locale="en-AU"
                // className={getInputClassName("priceAUD")}
              />
              {touched.priceAUD && errors.priceAUD && (
                <span className="text-sm text-danger">{errors.priceAUD}</span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Credits
              </label>
              <InputNumber
                id="credits"
                value={formValues.credits}
                onValueChange={(e) => {
                  setFormValues({ ...formValues, credits: e.value || 0 });
                  setErrors({
                    ...errors,
                    credits: validateField("credits", e.value),
                  });
                }}
                onBlur={() => handleBlur("credits")}
                // className={getInputClassName("credits")}
              />
              {touched.credits && errors.credits && (
                <span className="text-sm text-danger">{errors.credits}</span>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({ name: "INVESTOR", priceAUD: 0, credits: 0 })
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

export default MembershipCreateForm;
