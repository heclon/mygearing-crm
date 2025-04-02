"use client";
import React from "react";
import { InputText } from "primereact/inputtext";
import { InputMask } from "primereact/inputmask";
import { KeyFilterType } from "primereact/keyfilter";

interface PhoneNumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  keyfilter?: KeyFilterType;
  pt?: {
    root?: { className?: string };
    // Add other PrimeReact template parts as needed
  };
}

const PhoneNumberField: React.FC<PhoneNumberFieldProps> = ({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  placeholder = "Enter phone number",
  required = false,
  className = "",
  keyfilter = "pint",
  pt,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Extract only numeric values if needed
    let newValue = e.target.value;
    if (keyfilter === "pint" || keyfilter === "int" || keyfilter === "num") {
      newValue = newValue.replace(/[^\d]/g, "");
    }
    onChange(newValue);
  };

  return (
    <div className={`field ${className}`}>
      <label
        htmlFor={id}
        className="mb-3 block text-sm font-medium text-black dark:text-white"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <InputText
        id={id}
        type="tel"
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        keyfilter={keyfilter}
        className={`w-full ${error ? "p-invalid border-red-500" : ""}`}
        pt={pt}
      />
      <div className="mt-1 min-h-[24px]">
        {error && (
          <small className="p-error mt-1 block text-red-500">{error}</small>
        )}
      </div>
    </div>
  );
};

export default PhoneNumberField;
