import React from "react";
import { InputText } from "primereact/inputtext";

interface PhoneInputProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  className?: string;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  error,
  className = "",
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers, +, -, and spaces
    const sanitizedValue = e.target.value.replace(/[^\d\s+-]/g, "");
    e.target.value = sanitizedValue;
    onChange(e);
  };

  return (
    <div className={className}>
      <InputText
        id={id}
        name={name}
        type="tel"
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        className={`w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
          error ? "border-danger" : ""
        }`}
        placeholder="Enter phone number"
      />
      {error && <small className="text-danger">{error}</small>}
    </div>
  );
};

export default PhoneInput;
