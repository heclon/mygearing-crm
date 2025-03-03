"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";

export interface AccountCreateFormInputValues {
  accountId?: string;
  abn?: string;
  name: string;
  email: string;
  mobile: string;
  accountType: "Individual" | "Company" | "Trust" | "SMSF";
  phone?: string;
}

interface AccountCreateFormProps {
  onSubmit: (data: AccountCreateFormInputValues) => void;
  isLoading?: boolean;
}

const accountTypes = [
  { label: "Individual", value: "Individual" },
  { label: "Company", value: "Company" },
  { label: "Trust", value: "Trust" },
  { label: "SMSF", value: "SMSF" },
];

const AccountCreateForm: React.FC<AccountCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState<AccountCreateFormInputValues>({
    accountId: "",
    name: "",
    accountType: "Individual",
    email: "",
    phone: "",
    mobile: "",
    abn: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    onSubmit(formValues);

    setLoading(false);
  };

  const fieldStyle = {
    backgroundColor: "#F9FAFB",
    borderRadius: "0.5rem",
    padding: "0.75rem",
    border: "1px solid #E5E7EB",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
  };

  return (
    <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 pt-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">
        Create New Account
      </h4>

      {isLoading ? (
        <Loader />
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Name <span className="text-red-500">*</span>
              </label>

              <InputText
                value={formValues.name}
                onChange={(e) => {
                  setFormValues({ ...formValues, name: e.target.value });
                }}
                placeholder="Enter account name"
                required
                className="w-full"
                style={{ width: "100%" }}
              />
            </div>

            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Type <span className="text-red-500">*</span>
              </label>

              <Dropdown
                value={formValues.accountType}
                onChange={(e) => {
                  setFormValues({ ...formValues, accountType: e.value });
                }}
                options={accountTypes}
                placeholder="Select type"
                className="w-full"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Email <span className="text-red-500">*</span>
              </label>

              <InputText
                value={formValues.email}
                onChange={(e) => {
                  setFormValues({ ...formValues, email: e.target.value });
                }}
                placeholder="Enter email address"
                required
                className="w-full"
                style={{ width: "100%" }}
              />
            </div>
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Phone
              </label>

              <InputText
                value={formValues.phone}
                onChange={(e) => {
                  setFormValues({ ...formValues, phone: e.target.value });
                }}
                placeholder="Enter phone number"
                className="w-full"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Mobile
              </label>

              <InputText
                value={formValues.mobile}
                onChange={(e) => {
                  setFormValues({ ...formValues, mobile: e.target.value });
                }}
                placeholder="Enter mobile number"
                className="w-full"
                style={{ width: "100%" }}
              />
            </div>
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                ABN
              </label>

              <InputText
                value={formValues.abn}
                onChange={(e) => {
                  setFormValues({ ...formValues, abn: e.target.value });
                }}
                placeholder="Enter ABN"
                className="w-full"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({
                  accountId: "",
                  name: "",
                  accountType: "Individual",
                  email: "",
                  phone: "",
                  mobile: "",
                  abn: "",
                })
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

export default AccountCreateForm;
