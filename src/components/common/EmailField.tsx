"use client";
import React from "react";
import { InputText } from "primereact/inputtext";

interface EmailFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  pt?: {
    root?: { className?: string };
    // Add other PrimeReact template parts as needed
  };
}

const EmailField: React.FC<EmailFieldProps> = ({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  placeholder = "Enter email address",
  required = false,
  className = "",
  pt,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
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
        type="email"
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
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

export default EmailField;
