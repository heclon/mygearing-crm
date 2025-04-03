"use client";
import React, { useState, useRef, useEffect } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";

export interface ProjectCreateFormInputValues {
  projectId?: string;
  name: string;
  address?: string;
  status?: "PLANNING" | "UNDER_CONSTRUCTION" | "COMPLETED";
  units?: number;
  developerId?: string;
}

interface ProjectCreateFormProps {
  onSubmit: (data: ProjectCreateFormInputValues) => void;
  isLoading?: boolean;
}

interface DeveloperOption {
  value: string;
  label: string;
}

const client = generateClient<Schema>();

const ProjectCreateForm: React.FC<ProjectCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState<ProjectCreateFormInputValues>({
    projectId: "",
    name: "",
    address: "",
    status: "PLANNING",
    units: 0,
    developerId: "123",
  });
  const [developers, setDevelopers] = useState<DeveloperOption[]>([]);
  const [selectedDeveloper, setSelectedDeveloper] =
    useState<DeveloperOption | null>(null);
  const [loadingDevelopers, setLoadingDevelopers] = useState(true);

  useEffect(() => {
    const fetchDevelopers = async () => {
      setLoadingDevelopers(true);
      try {
        const { data, errors } = await client.models.Developer.list();
        if (errors) {
          console.error("Error fetching developers:", errors);
          return;
        }

        const formattedDevelopers = data.map((dev) => ({
          value: dev.developerId,
          label: dev.name || "Unknown Developer",
        }));
        setDevelopers(formattedDevelopers);
      } catch (error) {
        console.error("Error fetching developers:", error);
      } finally {
        setLoadingDevelopers(false);
      }
    };

    fetchDevelopers();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!selectedDeveloper) {
      console.error("Developer is required");
      setLoading(false);
      return;
    }

    onSubmit({ ...formValues, developerId: selectedDeveloper.value });

    setLoading(false);
  };

  const validateField = (fieldName: string, value: any) => {
    switch (fieldName) {
      case "number":
        return !value ? "Units is required" : "";
      case "address":
        return !value ? "Address is required" : "";
      case "value":
        return value === undefined || value < 0 ? "Value is required" : "";
      default:
        return "";
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Real Estate Project Registration Form
        </h3>
      </div>
      {isLoading ? (
        <Loader />
      ) : (
        <form onSubmit={handleSubmit} className="p-6.5">
          <div className="mb-4.5 grid grid-cols-2 gap-6">
            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Project Name <span className="text-danger">*</span>
              </label>
              <InputText
                value={formValues.name}
                onChange={(e) => {
                  setFormValues({ ...formValues, name: e.target.value });
                }}
                placeholder="Enter project name"
                required
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
              {/* {touched.name && errors.name && (
                <span className="text-sm text-danger">{errors.name}</span>
              )} */}
            </div>

            <div className="mb-4.5">
              <label className="mb-2.5 block text-black dark:text-white">
                Address <span className="text-danger">*</span>
              </label>
              <InputText
                value={formValues.address}
                onChange={(e) => {
                  setFormValues({ ...formValues, address: e.target.value });
                }}
                placeholder="Enter project address"
                required
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
            </div>

            <div className="mb-4.5">
              <label className="mb-2.5 block text-black dark:text-white">
                Developer <span className="text-danger">*</span>
              </label>
              <Dropdown
                value={selectedDeveloper}
                onChange={(e) => setSelectedDeveloper(e.value)}
                options={developers}
                optionLabel="label"
                placeholder="Select a Developer"
                required
                className="w-full rounded border-[1.5px] border-stroke bg-transparent font-medium outline-none transition focus:border-primary active:border-primary"
                filter
                filterBy="label"
                emptyFilterMessage="No developers found"
                emptyMessage="No developers available"
                loading={loadingDevelopers}
                style={{ width: "100%" }}
              />
              {!selectedDeveloper && (
                <small className="p-error mt-1 block">
                  Developer is required
                </small>
              )}
            </div>

            <div className="mb-4.5">
              <label className="mb-2.5 block text-black dark:text-white">
                Status <span className="text-danger">*</span>
              </label>
              <Dropdown
                value={formValues.status}
                onChange={(e) =>
                  setFormValues({ ...formValues, status: e.value })
                }
                options={[
                  { label: "Planning", value: "PLANNING" },
                  {
                    label: "Under Construction",
                    value: "UNDER_CONSTRUCTION",
                  },
                  { label: "Completed", value: "COMPLETED" },
                ]}
                placeholder="Select Status"
                required
                className="w-full rounded border-[1.5px] border-stroke bg-transparent font-medium outline-none transition focus:border-primary active:border-primary"
                style={{ width: "100%" }}
              />
            </div>
          </div>
          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              onClick={() =>
                setFormValues({
                  projectId: "",
                  name: "",
                  address: "",
                  status: "PLANNING",
                  units: 0,
                  developerId: "",
                })
              }
            >
              Clear
            </button>
            <button
              type="submit"
              className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
            >
              Save
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ProjectCreateForm;
