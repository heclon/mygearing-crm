"use client";
import React, { useState, useRef } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";

export interface ProjectCreateFormInputValues {
  projectId?: string;
  name: string;
  address?: string;
  developerId?: string;
}

interface ProjectCreateFormProps {
  onSubmit: (data: ProjectCreateFormInputValues) => void;
  isLoading?: boolean;
}

const ProjectCreateForm: React.FC<ProjectCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState<ProjectCreateFormInputValues>({
    projectId: "",
    name: "",
    address: "",
    // developerId: "123",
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
        Create New Project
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
                placeholder="Enter Project name"
                required
                className="w-full"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="col-span-1">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Address <span className="text-red-500">*</span>
              </label>

              <InputText
                value={formValues.address}
                onChange={(e) => {
                  setFormValues({ ...formValues, address: e.target.value });
                }}
                placeholder="Address"
                required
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
                  projectId: "",
                  name: "",
                  address: "",
                  developerId: "",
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

export default ProjectCreateForm;
