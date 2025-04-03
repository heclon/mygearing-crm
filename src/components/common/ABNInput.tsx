"use client";
import React from "react";
import { InputText } from "primereact/inputtext";

export const validateABN = (abn: string): boolean => {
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

export interface ABNInputProps {
  id: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  label?: string;
  required?: boolean;
  className?: string;
  placeholder?: string;
  pt?: any;
}

const ABNInput: React.FC<ABNInputProps> = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  error,
  label,
  required = false,
  className = "",
  placeholder = "e.g. 51 824 753 556",
  pt,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow digits and spaces for ABN
    const newValue = e.target.value.replace(/[^\d\s]/g, "");
    onChange(newValue);
  };

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={id}
          className="mb-3 block text-sm font-medium text-black dark:text-white"
        >
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <InputText
        id={id}
        name={name || id}
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition ${
          error
            ? "p-invalid border-danger focus:border-danger active:border-danger"
            : "border-stroke focus:border-primary active:border-primary dark:border-form-strokedark dark:focus:border-primary"
        }`}
        maxLength={14} // Allow for spaces (11 digits + potential spaces)
        placeholder={placeholder}
        style={
          error
            ? {
                border: "1px solid red",
                borderRadius: "6px",
              }
            : {}
        }
        pt={pt}
      />
      <div className="mt-1 min-h-[24px]">
        {error && <span className="text-sm text-danger">{error}</span>}
      </div>
    </div>
  );
};

export default ABNInput;
