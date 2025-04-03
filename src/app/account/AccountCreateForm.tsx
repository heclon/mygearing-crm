"use client";
import React, { useState, useRef, useEffect } from "react";
import { Formik, Form, FormikProps } from "formik";
import * as Yup from "yup";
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

// Define validation schema using Yup
const validationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string().required("Phone is required"),
  mobile: Yup.string().required("Mobile is required"),
  abn: Yup.string().required("ABN is required"),
  accountType: Yup.string()
    .oneOf(["INDIVIDUAL", "COMPANY", "TRUST", "SMSF"], "Invalid account type")
    .required("Account type is required"),
  remainingCredits: Yup.number()
    .min(0, "Credits must be at least 0")
    .required("Remaining credits is required"),
  membershipId: Yup.string().required("Membership is required"),
});

const client = generateClient<Schema>();

const AccountCreateForm: React.FC<AccountCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [memberships, setMemberships] = useState<MembershipOption[]>([]);
  const [loadingMemberships, setLoadingMemberships] = useState(true);
  const formRef = useRef<HTMLFormElement>(null);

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

  const initialValues: AccountCreateFormInputValues = {
    name: "",
    email: "",
    phone: "",
    mobile: "",
    abn: "",
    accountType: "INDIVIDUAL",
    remainingCredits: 60,
    membershipId: "",
  };

  const handleFormSubmit = async (values: AccountCreateFormInputValues) => {
    try {
      await onSubmit(values);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const fieldStyle = {
    width: "100%",
    maxWidth: "100%",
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
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleFormSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
            resetForm,
            isSubmitting,
          }: FormikProps<AccountCreateFormInputValues>) => (
            <Form ref={formRef} className="p-6.5">
              <div className="mb-4.5 grid grid-cols-3 gap-6">
                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Name <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter account name"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.name && errors.name
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.name && errors.name
                        ? {
                            border: "2px solid rgb(239, 68, 68)",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.name && errors.name && (
                      <span className="text-sm text-danger">{errors.name}</span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Email <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter email"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.email && errors.email
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.email && errors.email
                        ? {
                            border: "2px solid rgb(239, 68, 68)",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.email && errors.email && (
                      <span className="text-sm text-danger">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    ABN <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="abn"
                    name="abn"
                    value={values.abn}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter ABN"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.abn && errors.abn
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.abn && errors.abn
                        ? {
                            border: "2px solid rgb(239, 68, 68)",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.abn && errors.abn && (
                      <span className="text-sm text-danger">{errors.abn}</span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Phone <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="phone"
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter phone"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.phone && errors.phone
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.phone && errors.phone
                        ? {
                            border: "2px solid rgb(239, 68, 68)",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.phone && errors.phone && (
                      <span className="text-sm text-danger">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Mobile <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="mobile"
                    name="mobile"
                    value={values.mobile}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter mobile"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.mobile && errors.mobile
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.mobile && errors.mobile
                        ? {
                            border: "2px solid rgb(239, 68, 68)",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.mobile && errors.mobile && (
                      <span className="text-sm text-danger">
                        {errors.mobile}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Account Type <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="accountType"
                      name="accountType"
                      value={values.accountType}
                      onChange={(e) => setFieldValue("accountType", e.value)}
                      options={accountTypeOptions}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select Account Type"
                      className={`w-full ${
                        touched.accountType && errors.accountType
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(
                        touched.accountType && errors.accountType,
                      )}
                      style={
                        touched.accountType && errors.accountType
                          ? {
                              border: "2px solid rgb(239, 68, 68)",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                      onBlur={handleBlur}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.accountType && errors.accountType && (
                      <span className="text-sm text-danger">
                        {errors.accountType}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Remaining Credits <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <InputNumber
                      id="remainingCredits"
                      name="remainingCredits"
                      value={values.remainingCredits}
                      onValueChange={(e) =>
                        setFieldValue("remainingCredits", e.value || 0)
                      }
                      onBlur={handleBlur}
                      placeholder="Enter remaining credits"
                      showButtons
                      min={0}
                      className="w-full"
                      inputClassName={`w-full ${
                        touched.remainingCredits && errors.remainingCredits
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(
                        touched.remainingCredits && errors.remainingCredits,
                      )}
                      style={
                        touched.remainingCredits && errors.remainingCredits
                          ? {
                              width: "100%",
                              border: "2px solid rgb(239, 68, 68)",
                              borderRadius: "6px",
                            }
                          : { width: "100%" }
                      }
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.remainingCredits && errors.remainingCredits && (
                      <span className="text-sm text-danger">
                        {errors.remainingCredits}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Membership <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="membershipId"
                      name="membershipId"
                      value={values.membershipId}
                      onChange={(e) => setFieldValue("membershipId", e.value)}
                      options={memberships}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select a Membership"
                      filter
                      filterBy="label"
                      className={`w-full ${
                        touched.membershipId && errors.membershipId
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(
                        touched.membershipId && errors.membershipId,
                      )}
                      style={
                        touched.membershipId && errors.membershipId
                          ? {
                              border: "2px solid rgb(239, 68, 68)",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                      emptyFilterMessage="No memberships found"
                      emptyMessage={
                        loadingMemberships
                          ? "Loading memberships..."
                          : "No memberships available"
                      }
                      loading={loadingMemberships}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.membershipId && errors.membershipId && (
                      <span className="text-sm text-danger">
                        {errors.membershipId}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-4.5">
                <button
                  type="button"
                  onClick={() => resetForm()}
                  className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
                >
                  {isSubmitting ? "Saving..." : "Save"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
};

export default AccountCreateForm;
