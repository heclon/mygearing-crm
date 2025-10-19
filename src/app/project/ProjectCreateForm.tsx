"use client";
import React, { useState, useRef, useEffect } from "react";
import { Formik, Form, FormikProps } from "formik";
import * as Yup from "yup";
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

// Define validation schema using Yup
const validationSchema = Yup.object().shape({
  name: Yup.string().required("Project name is required"),
  address: Yup.string().required("Address is required"),
  status: Yup.string()
    .oneOf(["PLANNING", "UNDER_CONSTRUCTION", "COMPLETED"], "Invalid status")
    .required("Status is required"),
  developerId: Yup.string().required("Developer is required"),
  units: Yup.number().min(1, "Units must be at least 1"),
});

const client = generateClient<Schema>();

const ProjectCreateForm: React.FC<ProjectCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [developers, setDevelopers] = useState<DeveloperOption[]>([]);
  const [loadingDevelopers, setLoadingDevelopers] = useState(true);
  const formRef = useRef<HTMLFormElement>(null);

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

  const initialValues: ProjectCreateFormInputValues = {
    projectId: "",
    name: "",
    address: "",
    status: undefined,
    units: 1,
    developerId: "",
  };

  const handleFormSubmit = async (values: ProjectCreateFormInputValues) => {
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
          Real Estate Project Registration Form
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
          }: FormikProps<ProjectCreateFormInputValues>) => (
            <Form ref={formRef} className="p-6.5">
              <div className="mb-4.5 grid grid-cols-2 gap-6">
                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Project Name <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter project name"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.name && errors.name
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.name && errors.name
                        ? {
                            border: "2px solid red",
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
                    Address <span className="text-danger">*</span>
                  </label>
                  <InputText
                    id="address"
                    name="address"
                    value={values.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter project address"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.address && errors.address
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.address && errors.address
                        ? {
                            border: "2px solid red",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.address && errors.address && (
                      <span className="text-sm text-danger">
                        {errors.address}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Developer <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="developerId"
                      name="developerId"
                      value={values.developerId}
                      options={developers}
                      onChange={(e) => setFieldValue("developerId", e.value)}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select a Developer"
                      filter
                      filterBy="label"
                      className={`w-full ${
                        touched.developerId && errors.developerId
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(
                        touched.developerId && errors.developerId,
                      )}
                      style={
                        touched.developerId && errors.developerId
                          ? {
                              border: "2px solid red",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                      emptyFilterMessage="No developers found"
                      emptyMessage={
                        loadingDevelopers
                          ? "Loading developers..."
                          : "No developers available"
                      }
                      loading={loadingDevelopers}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.developerId && errors.developerId && (
                      <span className="text-sm text-danger">
                        {errors.developerId}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Status <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="status"
                      name="status"
                      value={values.status}
                      onChange={(e) => setFieldValue("status", e.value)}
                      options={[
                        { label: "Planning", value: "PLANNING" },
                        {
                          label: "Under Construction",
                          value: "UNDER_CONSTRUCTION",
                        },
                        { label: "Completed", value: "COMPLETED" },
                      ]}
                      placeholder="Select Status"
                      className={`w-full ${
                        touched.status && errors.status
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(touched.status && errors.status)}
                      style={
                        touched.status && errors.status
                          ? {
                              border: "2px solid red",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                      onBlur={handleBlur}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.status && errors.status && (
                      <span className="text-sm text-danger">
                        {errors.status}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-xs font-medium text-black dark:text-white">
                        Units
                      </label>
                      <InputNumber
                        id="units"
                        name="units"
                        value={values.units}
                        onValueChange={(e) =>
                          setFieldValue("units", e.value || 0)
                        }
                        showButtons
                        min={1}
                        className="w-full"
                        inputClassName={`w-full ${
                          touched.units && errors.units
                            ? "border-danger focus:border-danger active:border-danger"
                            : "border-stroke focus:border-primary active:border-primary"
                        }`}
                        invalid={Boolean(touched.units && errors.units)}
                        style={
                          touched.units && errors.units
                            ? {
                                width: "100%",
                                border: "2px solid red",
                                borderRadius: "6px",
                              }
                            : { width: "100%" }
                        }
                        onBlur={handleBlur}
                      />
                      <div className="mt-1 min-h-[20px]">
                        {touched.units && errors.units && (
                          <span className="text-sm text-danger">
                            {errors.units}
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      {/* Intentionally left empty to match PropertyCreateForm layout */}
                    </div>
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

export default ProjectCreateForm;
