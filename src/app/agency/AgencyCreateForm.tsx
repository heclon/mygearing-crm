"use client";
import React, { useState, useEffect } from "react";
import { generateClient } from "aws-amplify/api";
import Loader from "@/components/common/Loader";
import type { Schema } from "../../../amplify/data/resource";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";
Amplify.configure(outputs);

const client = generateClient<Schema>();

export declare type AgencyCreateFormInputValues = {
  name?: string;
  email?: string;
  abn?: string;
  phone?: string;
  address?: string;
  parentAgencyId?: string;
  // agents?: string[];
  isBranch: boolean;
};

interface AgencyCreateFormProps {
  onChange?: (fields: any) => void;
  onSubmit?: (fields: any) => void;
  isLoading?: boolean;
  value?: {
    name: string;
    email: string;
    abn: string;
    phone: string;
    address: string;
    parentAgencyId: string;
    isBranch: boolean;
  };
}

const validateField = (fieldName: string, value: string | string[]) => {
  if (Array.isArray(value)) {
    switch (fieldName) {
      // case "agents":
      //   return value.length === 0 ? "At least one agent is required" : "";
      default:
        return "";
    }
  }

  if (typeof value === "boolean" && fieldName === "isBranch") {
    return "";
  }

  switch (fieldName) {
    case "name":
      return value.trim() === "" ? "Name is required" : "";
    case "email":
      if (value.trim() === "") return "Email is required";
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return !emailRegex.test(value) ? "Invalid email format" : "";
    case "phone":
      if (value.trim() === "") return "Phone is required";
      const phoneRegex = /^\d+$/;
      return !phoneRegex.test(value) ? "Phone must contain only numbers" : "";
    case "address":
      return value.trim() === "" ? "Address is required" : "";
    case "abn":
      return value.trim() === "" ? "ABN is required" : "";
    default:
      return "";
  }
};

export function AgencyCreateForm({
  onChange,
  onSubmit,
  isLoading,
}: AgencyCreateFormProps) {
  const [formValues, setFormValues] = useState<AgencyCreateFormInputValues>({
    name: "",
    email: "",
    abn: "",
    phone: "",
    address: "",
    parentAgencyId: "",
    isBranch: false,
    // agents: [],
  });

  const [agents, setAgents] = useState<Array<{ id: string; fullName: string }>>(
    [],
  );

  const [parentAgencies, setParentAgencies] = useState<
    Array<{ agencyId: string; name: string; parentAgencyId: string }>
  >([]);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({
    name: false,
    abn: false,
    email: false,
    phone: false,
    address: false,
    parentAgencyId: false,
    // agents: false,
    isBranch: false,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [agentsResponse, agenciesResponse] = await Promise.all([
          client.models.Agent.list(),
          client.models.Agency.list(),
        ]);

        setAgents(
          agentsResponse.data.map((agent) => ({
            id: agent.agentId,
            fullName: agent.fullName,
          })),
        );
        setParentAgencies(
          agenciesResponse.data.map((agency) => ({
            agencyId: agency.agencyId,
            name: agency.name,
            parentAgencyId: agency.parentAgencyId ?? "", // Provide empty string as fallback
          })),
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    // setFormValues((prev) => ({
    //   ...prev,
    //   [name]: value,
    // }));
    // setErrors((prev) => ({
    //   ...prev,
    //   [name]: validateField(name, value),
    // }));
    setFormValues({ ...formValues, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  // const handleMultiSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const selectedOptions = Array.from(e.target.selectedOptions).map(
  //     (option) => option.value,
  //   );
  //   setFormValues((prev) => ({
  //     ...prev,
  //     agents: selectedOptions,
  //   }));
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      abn: true,
      phone: true,
      address: true,
      parentAgencyId: true,
      isBranch: true,
    });
    const newErrors: Record<string, string> = {};
    Object.keys(formValues).forEach((key) => {
      if (key !== "parentAgencyId") {
        const value = formValues[key as keyof AgencyCreateFormInputValues];
        // Handle boolean value specifically
        if (key === "isBranch") {
          return; // Skip validation for boolean fields
        }
        const error = validateField(key, (value as string) || "");
        if (error) newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    if (onSubmit) {
      onSubmit(formValues);
    }
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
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
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Agency Registration Form
        </h3>
      </div>

      {isLoading ? (
        <Loader />
      ) : (
        <form className="flex flex-col gap-5.5 p-6.5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formValues.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("name")}
              />
              {touched.name && errors && "name" in errors && (
                <span className="text-sm text-danger">
                  {errors.name as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formValues.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("email")}
              />
              {touched.email && errors && "email" in errors && (
                <span className="text-sm text-danger">
                  {errors.email as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formValues.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("phone")}
              />
              {touched.phone && errors && "phone" in errors && (
                <span className="text-sm text-danger">
                  {errors.phone as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Address
              </label>
              <textarea
                name="address"
                value={formValues.address}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("address")}
              />
              {touched.address && errors && "address" in errors && (
                <span className="text-sm text-danger">
                  {errors.address as string}
                </span>
              )}
            </div>

            {/* <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Parent Agency
              </label>
              <select
                name="parentAgencyId"
                value={formValues.parentAgencyId}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClassName("parentAgencyId")}
              >
                <option value="">Select Parent Agency</option>
                {parentAgencies.map((agency) => (
                  <option key={agency.agencyId} value={agency.agencyId}>
                    {agency.name}
                  </option>
                ))}
              </select>
            </div> */}

            {/* <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Agents
              </label>
              <select
                multiple
                name="agents"
                value={formValues.agents}
                onChange={handleMultiSelectChange}
                onBlur={handleBlur}
                className={getInputClassName("agents")}
              >
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.fullName}
                  </option>
                ))}
              </select>
            </div> */}

            <div className="flex items-center">
              <label className="flex cursor-pointer select-none items-center">
                <input
                  type="checkbox"
                  name="isBranch"
                  checked={formValues.isBranch}
                  onChange={handleCheckboxChange}
                  className="h-5 w-5 cursor-pointer rounded-md border-gray-300 bg-white checked:border-[#7C5DFA] checked:bg-[#7C5DFA] focus:ring-[#7C5DFA] dark:border-strokedark"
                />
                <span className="ml-2 text-sm font-medium text-black dark:text-white">
                  Is Branch?
                </span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() => {
                setFormValues({
                  name: "",
                  email: "",
                  abn: "",
                  phone: "",
                  address: "",
                  parentAgencyId: "",
                  isBranch: false,
                  // agents: [],
                });
                setErrors({});
                setTouched({
                  name: false,
                  email: false,
                  abn: false,
                  phone: false,
                  address: false,
                  parentAgencyId: false,
                  isBranch: false,
                  // agents: false,
                });
              }}
              className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
            >
              Clear
            </button>
            <button
              type="submit"
              className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
            >
              {isLoading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AgencyCreateForm;
