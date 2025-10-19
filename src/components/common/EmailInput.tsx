import React from "react";
import { InputText } from "primereact/inputtext";

interface EmailInputProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  className?: string;
}

const EmailInput: React.FC<EmailInputProps> = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  error,
  className = "",
}) => {
  return (
    <div className={className}>
      <InputText
        id={id}
        name={name}
        type="email"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
          error ? "border-danger" : ""
        }`}
        placeholder="Enter email address"
      />
      {error && <small className="text-danger">{error}</small>}
    </div>
  );
};

export default EmailInput;
