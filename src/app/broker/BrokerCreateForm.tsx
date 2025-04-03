"use client";
import React, { useState, useEffect } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";

export interface BrokerCreateFormInputValues {
  brokerId?: string;
  name: string;
  abn?: string;
  phone?: string;
  mobile?: string;
  email?: string;
  brokerageId: string;
}

interface BrokerCreateFormProps {
  onSubmit: (data: BrokerCreateFormInputValues) => void;
  isLoading?: boolean;
}

interface BrokerageOption {
  value: string;
  label: string;
}

const client = generateClient<Schema>();

const BrokerCreateForm: React.FC<BrokerCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState<BrokerCreateFormInputValues>({
    name: "",
    abn: "",
    phone: "",
    mobile: "",
    email: "",
    brokerageId: "",
  });
  const [brokerages, setBrokerages] = useState<BrokerageOption[]>([]);
  const [selectedBrokerage, setSelectedBrokerage] =
    useState<BrokerageOption | null>(null);
  const [loadingBrokerages, setLoadingBrokerages] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    name: false,
    abn: false,
    phone: false,
    mobile: false,
    email: false,
    brokerageId: false,
  });

  useEffect(() => {
    const fetchBrokerages = async () => {
      setLoadingBrokerages(true);
      try {
        const { data, errors } = await client.models.Brokerage.list();
        if (errors) {
          console.error("Error fetching brokerages:", errors);
          return;
        }

        const formattedBrokerages = data.map((brokerage) => ({
          value: brokerage.brokerageId,
          label: brokerage.name || "Unknown Brokerage",
        }));
        setBrokerages(formattedBrokerages);
      } catch (error) {
        console.error("Error fetching brokerages:", error);
      } finally {
        setLoadingBrokerages(false);
      }
    };

    fetchBrokerages();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTouched({
      name: true,
      abn: true,
      phone: true,
      mobile: true,
      email: true,
      brokerageId: true,
    });

    // Validation
    const newErrors: Record<string, string> = {};
    if (!formValues.name) {
      newErrors.name = "Name is required";
    }
    if (!selectedBrokerage) {
      newErrors.brokerageId = "Brokerage is required";
    }
    if (formValues.email && !/^\S+@\S+\.\S+$/.test(formValues.email)) {
      newErrors.email = "Valid email is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setLoading(false);
      return;
    }

    onSubmit({
      ...formValues,
      brokerageId: selectedBrokerage?.value || "",
    });

    // Reset form
    setFormValues({
      name: "",
      abn: "",
      phone: "",
      mobile: "",
      email: "",
      brokerageId: "",
    });
    setSelectedBrokerage(null);
    setTouched({
      name: false,
      abn: false,
      phone: false,
      mobile: false,
      email: false,
      brokerageId: false,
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
          Broker Registration Form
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
                placeholder="Enter broker name"
                required
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
              {touched.name && errors.name && (
                <small className="p-error mt-1 block">{errors.name}</small>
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
                Email
              </label>
              <InputText
                value={formValues.email}
                onChange={(e) => {
                  setFormValues({ ...formValues, email: e.target.value });
                }}
                onBlur={() => handleBlur("email")}
                placeholder="Enter email"
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
              {touched.email && errors.email && (
                <small className="p-error mt-1 block">{errors.email}</small>
              )}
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
                Brokerage <span className="text-danger">*</span>
              </label>
              <Dropdown
                value={selectedBrokerage}
                onChange={(e) => setSelectedBrokerage(e.value)}
                options={brokerages}
                optionLabel="label"
                placeholder="Select a Brokerage"
                required
                className="p-inputtext-sm w-full"
                filter
                filterBy="label"
                emptyFilterMessage="No brokerages found"
                emptyMessage="No brokerages available"
                loading={loadingBrokerages}
                onBlur={() => handleBlur("brokerageId")}
              />
              {touched.brokerageId && errors.brokerageId && (
                <small className="p-error mt-1 block">
                  {errors.brokerageId}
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
                  abn: "",
                  phone: "",
                  mobile: "",
                  email: "",
                  brokerageId: "",
                });
                setSelectedBrokerage(null);
                setTouched({
                  name: false,
                  abn: false,
                  phone: false,
                  mobile: false,
                  email: false,
                  brokerageId: false,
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

export default BrokerCreateForm;
