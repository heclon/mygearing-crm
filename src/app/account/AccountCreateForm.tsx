"use client";
import React, { useState, useEffect } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";

export interface AccountCreateFormInputValues {
  accountId?: string;
  name: string;
  email: string;
  phone?: string;
  mobile?: string;
  abn?: string;
  accountType?: "INDIVIDUAL" | "COMPANY" | "TRUST" | "SMSF";
  remainingCredits?: number;
  membershipId: string;
}

interface AccountCreateFormProps {
  onSubmit: (data: AccountCreateFormInputValues) => void;
  isLoading?: boolean;
}

interface MembershipOption {
  value: string;
  label: string;
}

const accountTypeOptions = [
  { label: "Individual", value: "INDIVIDUAL" },
  { label: "Company", value: "COMPANY" },
  { label: "Trust", value: "TRUST" },
  { label: "SMSF", value: "SMSF" },
];

const client = generateClient<Schema>();

const AccountCreateForm: React.FC<AccountCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState<AccountCreateFormInputValues>({
    name: "",
    email: "",
    phone: "",
    mobile: "",
    abn: "",
    accountType: "INDIVIDUAL",
    remainingCredits: 0,
    membershipId: "",
  });
  const [memberships, setMemberships] = useState<MembershipOption[]>([]);
  const [selectedMembership, setSelectedMembership] =
    useState<MembershipOption | null>(null);
  const [loadingMemberships, setLoadingMemberships] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    mobile: false,
    abn: false,
    accountType: false,
    remainingCredits: false,
    membershipId: false,
  });

  useEffect(() => {
    const fetchMemberships = async () => {
      setLoadingMemberships(true);
      try {
        const { data, errors } = await client.models.Membership.list();
        if (errors) {
          console.error("Error fetching memberships:", errors);
          return;
        }

        const formattedMemberships = data.map((membership) => ({
          value: membership.membershipId,
          label: `${membership.name} ($${membership.priceAUD})`,
        }));
        setMemberships(formattedMemberships);
      } catch (error) {
        console.error("Error fetching memberships:", error);
      } finally {
        setLoadingMemberships(false);
      }
    };

    fetchMemberships();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTouched({
      name: true,
      email: true,
      phone: true,
      mobile: true,
      abn: true,
      accountType: true,
      remainingCredits: true,
      membershipId: true,
    });

    // Validation
    const newErrors: Record<string, string> = {};
    if (!formValues.name) {
      newErrors.name = "Name is required";
    }
    if (!formValues.email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formValues.email)) {
      newErrors.email = "Valid email is required";
    }
    if (!selectedMembership) {
      newErrors.membershipId = "Membership is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setLoading(false);
      return;
    }

    onSubmit({
      ...formValues,
      membershipId: selectedMembership?.value || "",
    });

    // Reset form
    setFormValues({
      name: "",
      email: "",
      phone: "",
      mobile: "",
      abn: "",
      accountType: "INDIVIDUAL",
      remainingCredits: 0,
      membershipId: "",
    });
    setSelectedMembership(null);
    setTouched({
      name: false,
      email: false,
      phone: false,
      mobile: false,
      abn: false,
      accountType: false,
      remainingCredits: false,
      membershipId: false,
    });
    setErrors({});
    setLoading(false);
  };

  const handleBlur = (fieldName: string) => {
    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Account Registration Form
        </h3>
      </div>
      {isLoading ? (
        <Loader />
      ) : (
        <form onSubmit={handleSubmit} className="p-6.5">
          <div className="mb-4.5 grid grid-cols-3 gap-6">
            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Name <span className="text-danger">*</span>
              </label>
              <InputText
                value={formValues.name}
                onChange={(e) => {
                  setFormValues({ ...formValues, name: e.target.value });
                }}
                onBlur={() => handleBlur("name")}
                placeholder="Enter account name"
                required
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
              {touched.name && errors.name && (
                <small className="p-error mt-1 block">{errors.name}</small>
              )}
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Email <span className="text-danger">*</span>
              </label>
              <InputText
                value={formValues.email}
                onChange={(e) => {
                  setFormValues({ ...formValues, email: e.target.value });
                }}
                onBlur={() => handleBlur("email")}
                placeholder="Enter email"
                required
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
              {touched.email && errors.email && (
                <small className="p-error mt-1 block">{errors.email}</small>
              )}
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                ABN
              </label>
              <InputText
                value={formValues.abn}
                onChange={(e) => {
                  setFormValues({ ...formValues, abn: e.target.value });
                }}
                onBlur={() => handleBlur("abn")}
                placeholder="Enter ABN"
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Phone
              </label>
              <InputText
                value={formValues.phone}
                onChange={(e) => {
                  setFormValues({ ...formValues, phone: e.target.value });
                }}
                onBlur={() => handleBlur("phone")}
                placeholder="Enter phone"
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Mobile
              </label>
              <InputText
                value={formValues.mobile}
                onChange={(e) => {
                  setFormValues({ ...formValues, mobile: e.target.value });
                }}
                onBlur={() => handleBlur("mobile")}
                placeholder="Enter mobile"
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Account Type
              </label>
              <Dropdown
                value={formValues.accountType}
                onChange={(e) => {
                  setFormValues({ ...formValues, accountType: e.value });
                }}
                options={accountTypeOptions}
                optionLabel="label"
                placeholder="Select Account Type"
                className="p-inputtext-sm w-full"
                onBlur={() => handleBlur("accountType")}
              />
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Remaining Credits
              </label>
              <InputNumber
                value={formValues.remainingCredits}
                onValueChange={(e) => {
                  setFormValues({
                    ...formValues,
                    remainingCredits: e.value || 0,
                  });
                }}
                onBlur={() => handleBlur("remainingCredits")}
                placeholder="Enter remaining credits"
                className="w-full"
                mode="decimal"
                minFractionDigits={0}
                maxFractionDigits={0}
              />
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Membership <span className="text-danger">*</span>
              </label>
              <Dropdown
                value={selectedMembership}
                onChange={(e) => setSelectedMembership(e.value)}
                options={memberships}
                optionLabel="label"
                placeholder="Select a Membership"
                required
                className="p-inputtext-sm w-full"
                filter
                filterBy="label"
                emptyFilterMessage="No memberships found"
                emptyMessage="No memberships available"
                loading={loadingMemberships}
                onBlur={() => handleBlur("membershipId")}
              />
              {touched.membershipId && errors.membershipId && (
                <small className="p-error mt-1 block">
                  {errors.membershipId}
                </small>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              onClick={() => {
                setFormValues({
                  name: "",
                  email: "",
                  phone: "",
                  mobile: "",
                  abn: "",
                  accountType: "INDIVIDUAL",
                  remainingCredits: 0,
                  membershipId: "",
                });
                setSelectedMembership(null);
                setTouched({
                  name: false,
                  email: false,
                  phone: false,
                  mobile: false,
                  abn: false,
                  accountType: false,
                  remainingCredits: false,
                  membershipId: false,
                });
                setErrors({});
              }}
            >
              Clear
            </button>
            <button
              type="submit"
              className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
              disabled={loading}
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
