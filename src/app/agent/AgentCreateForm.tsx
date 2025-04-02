"use client";
import React, { useState, useEffect, useRef } from "react";
import { Formik, Form, FormikProps } from "formik";
import * as Yup from "yup";
import Loader from "../../components/common/Loader/index";

import { Dropdown } from "primereact/dropdown";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";

import EmailField from "../../components/common/EmailField";
import PhoneNumberField from "../../components/common/PhoneNumberField";

export interface AgentCreateFormInputValues {
  agentId?: string;
  fullName: string;
  phone?: string;
  mobile?: string;
  email?: string;
  photo?: string;
  agencyId: string;
}

interface AgentCreateFormProps {
  onSubmit: (data: AgentCreateFormInputValues) => void;
  isLoading?: boolean;
}

interface AgencyOption {
  value: string;
  label: string;
}

// Define validation schema using Yup
const validationSchema = Yup.object().shape({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  // phone: Yup.string()
  //   .required("Phone is required")
  //   .test("phone-validation", "Phone number seems too short", (value) => {
  //     if (!value) return false;
  //     return value.length >= 8;
  //   }),
  mobile: Yup.string()
    .required("Mobile is required")
    .test("mobile-validation", "Mobile number seems too short", (value) => {
      if (!value) return false;
      return value.length >= 8;
    }),
  agencyId: Yup.string().required("Agency is required"),
});

const client = generateClient<Schema>();

const AgentCreateForm: React.FC<AgentCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [agencies, setAgencies] = useState<AgencyOption[]>([]);
  const [loadingAgencies, setLoadingAgencies] = useState(true);
  const [agencyLoadError, setAgencyLoadError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const fetchAgencies = async () => {
      setLoadingAgencies(true);
      try {
        const { data, errors: fetchErrors } = await client.models.Agency.list({
          selectionSet: ["agencyId", "name"],
        });
        if (fetchErrors) {
          console.error("Error fetching agencies:", fetchErrors);
          setAgencyLoadError("Failed to load agencies");
          return;
        }

        const formattedAgencies = data.map((agency) => ({
          value: agency.agencyId,
          label: agency.name || "Unknown Agency",
        }));
        setAgencies(formattedAgencies);
        setAgencyLoadError(null);
      } catch (error) {
        console.error("Error fetching agencies:", error);
        setAgencyLoadError("Failed to load agencies");
      } finally {
        setLoadingAgencies(false);
      }
    };

    fetchAgencies();
  }, []);

  const initialValues: AgentCreateFormInputValues = {
    fullName: "",
    phone: "",
    mobile: "",
    email: "",
    photo: "",
    agencyId: "",
  };

  const handleFormSubmit = async (
    values: AgentCreateFormInputValues,
    { resetForm }: any,
  ) => {
    try {
      await onSubmit(values);
      resetForm();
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
          Agent Registration Form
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
          }: FormikProps<AgentCreateFormInputValues>) => (
            <Form ref={formRef} className="flex flex-col gap-5.5 p-6.5">
              {agencyLoadError && (
                <div className="mb-4 text-center text-orange-500">
                  {agencyLoadError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2 md:grid-cols-3">
                <div className="field">
                  <label
                    htmlFor="fullName"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter full name"
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.fullName && errors.fullName
                        ? "border-2 !border-red-500"
                        : "border-[1.5px] border-stroke"
                    }`}
                  />
                  <div className="mt-1 h-6">
                    {touched.fullName && errors.fullName && (
                      <span className="text-sm text-red-500">
                        {errors.fullName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label
                    htmlFor="email"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Email <span className="text-danger">*</span>
                  </label>
                  <div className="w-full">
                    <EmailField
                      id="email"
                      label=""
                      value={values.email || ""}
                      onChange={(value: string) =>
                        setFieldValue("email", value)
                      }
                      onBlur={() => handleBlur("email")}
                      error={
                        touched.email && errors.email ? errors.email : undefined
                      }
                      className="w-full p-0"
                      pt={{
                        root: {
                          className: `w-full`,
                        },
                      }}
                      style={{
                        border:
                          touched.email && errors.email
                            ? "2px solid rgb(239, 68, 68)"
                            : "1.5px solid #E2E8F0",
                        borderRadius: "0.25rem",
                        padding: "0.75rem 1.25rem",
                      }}
                    />
                  </div>
                </div>

                {/* <div className="field"> */}
                {/* <label
                    htmlFor="phone"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Phone <span className="text-danger">*</span>
                  </label> */}
                {/* <div className="w-full">
                    <PhoneNumberField
                      id="phone"
                      label=""
                      value={values.phone || ""}
                      onChange={(value: string) =>
                        setFieldValue("phone", value)
                      }
                      onBlur={() => handleBlur("phone")}
                      error={
                        touched.phone && errors.phone ? errors.phone : undefined
                      }
                      className="w-full p-0"
                      keyfilter="num"
                      pt={{
                        root: {
                          className: `w-full`,
                        },
                      }}
                      style={{
                        border:
                          touched.phone && errors.phone
                            ? "2px solid rgb(239, 68, 68)"
                            : "1.5px solid #E2E8F0",
                        borderRadius: "0.25rem",
                        padding: "0.75rem 1.25rem",
                      }}
                    />
                  </div> */}
                {/* </div> */}

                <div className="field">
                  <label
                    htmlFor="mobile"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Mobile <span className="text-danger">*</span>
                  </label>
                  <div className="w-full">
                    <PhoneNumberField
                      id="mobile"
                      label=""
                      value={values.mobile || ""}
                      onChange={(value: string) =>
                        setFieldValue("mobile", value)
                      }
                      onBlur={() => handleBlur("mobile")}
                      error={
                        touched.mobile && errors.mobile
                          ? errors.mobile
                          : undefined
                      }
                      className="w-full p-0"
                      keyfilter="num"
                      pt={{
                        root: {
                          className: `w-full`,
                        },
                      }}
                      style={{
                        border:
                          touched.mobile && errors.mobile
                            ? "2px solid rgb(239, 68, 68)"
                            : "1.5px solid #E2E8F0",
                        borderRadius: "0.25rem",
                        padding: "0.75rem 1.25rem",
                      }}
                    />
                  </div>
                </div>

                <div className="field">
                  <label
                    htmlFor="agencyId"
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                  >
                    Agency <span className="text-danger">*</span>
                  </label>
                  <div className="w-full">
                    <Dropdown
                      id="agencyId"
                      name="agencyId"
                      value={values.agencyId}
                      onChange={(e) => setFieldValue("agencyId", e.value)}
                      options={agencies}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select an Agency"
                      filter
                      filterBy="label"
                      emptyFilterMessage="No agencies found"
                      emptyMessage={
                        loadingAgencies
                          ? "Loading agencies..."
                          : "No agencies available"
                      }
                      loading={loadingAgencies}
                      onBlur={handleBlur}
                      className={`w-full ${
                        touched.agencyId && errors.agencyId ? "p-invalid" : ""
                      }`}
                      style={{
                        border:
                          touched.agencyId && errors.agencyId
                            ? "2px solid rgb(239, 68, 68)"
                            : "1.5px solid #E2E8F0",
                        borderRadius: "0.25rem",
                        width: "100%",
                        height: "48px",
                      }}
                      pt={{
                        root: {
                          className: "w-full",
                        },
                        panel: {
                          className: "rounded-md border border-stroke",
                        },
                        wrapper: {
                          className: "w-full",
                        },
                        trigger: {
                          className: "px-5",
                        },
                      }}
                    />
                  </div>
                  <div className="mt-1 h-6">
                    {touched.agencyId && errors.agencyId && (
                      <span className="text-sm text-red-500">
                        {errors.agencyId}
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
                  {isSubmitting ? "Saving..." : "Register Agent"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
};

export default AgentCreateForm;
