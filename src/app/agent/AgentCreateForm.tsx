"use client";
import React, { useState, useEffect, useRef } from "react";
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

type TouchedState = {
  [K in keyof Omit<AgentCreateFormInputValues, "agentId" | "photo">]: boolean;
} & { agencyId: boolean };

interface AgentCreateFormProps {
  onSubmit: (data: AgentCreateFormInputValues) => void;
  isLoading?: boolean;
}

interface AgencyOption {
  value: string;
  label: string;
}

type ValidatedFields = "fullName" | "email" | "phone" | "mobile";

const validateField = (
  fieldName: ValidatedFields,
  value: string | undefined,
): string => {
  switch (fieldName) {
    case "fullName":
      return !value ? "Full name is required" : "";
    case "email":
      if (value && !/^\S+@\S+\.\S+$/.test(value)) {
        return "Invalid email format";
      }
      return !value ? "Email is required" : "";
    case "phone":
      if (value && value.length > 0 && value.length < 8) {
        return "Phone number seems too short";
      }
      return "";
    case "mobile":
      if (value && value.length > 0 && value.length < 8) {
        return "Mobile number seems too short";
      }
      return "";
    default:
      return "";
  }
};

const client = generateClient<Schema>();

const AgentCreateForm: React.FC<AgentCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [internalLoading, setInternalLoading] = useState(false);
  const [formValues, setFormValues] = useState<AgentCreateFormInputValues>({
    fullName: "",
    phone: "",
    mobile: "",
    email: "",
    photo: "",
    agencyId: "",
  });
  const [agencies, setAgencies] = useState<AgencyOption[]>([]);
  const [selectedAgency, setSelectedAgency] = useState<AgencyOption | null>(
    null,
  );
  const [loadingAgencies, setLoadingAgencies] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<TouchedState>({
    fullName: false,
    phone: false,
    mobile: false,
    email: false,
    agencyId: false,
  });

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
          setErrors((prev) => ({
            ...prev,
            agencyLoad: "Failed to load agencies",
          }));
          return;
        }

        const formattedAgencies = data.map((agency) => ({
          value: agency.agencyId,
          label: agency.name || "Unknown Agency",
        }));
        setAgencies(formattedAgencies);
      } catch (error) {
        console.error("Error fetching agencies:", error);
        setErrors((prev) => ({
          ...prev,
          agencyLoad: "Failed to load agencies",
        }));
      } finally {
        setLoadingAgencies(false);
      }
    };

    fetchAgencies();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const allTouched = Object.keys(touched).reduce((acc, key) => {
      if (key in touched) {
        acc[key as keyof TouchedState] = true;
      }
      return acc;
    }, {} as TouchedState);
    setTouched(allTouched);

    const newErrors: Record<string, string> = {};
    let hasErrors = false;

    // Validate fields explicitly by type
    if (formValues.fullName === "") {
      newErrors.fullName = "Full name is required";
      hasErrors = true;
    }

    // Validate email if it has a value
    if (formValues.email) {
      const emailError = validateField("email", formValues.email);
      if (emailError) {
        newErrors.email = emailError;
        hasErrors = true;
      }
    }

    // Validate phone if it has a value
    if (formValues.phone) {
      const phoneError = validateField("phone", formValues.phone);
      if (phoneError) {
        newErrors.phone = phoneError;
        hasErrors = true;
      }
    }

    // Validate mobile if it has a value
    if (formValues.mobile) {
      const mobileError = validateField("mobile", formValues.mobile);
      if (mobileError) {
        newErrors.mobile = mobileError;
        hasErrors = true;
      }
    }

    // Validate agency selection
    if (!selectedAgency) {
      newErrors.agencyId = "Agency is required";
      hasErrors = true;
    }

    setErrors(newErrors);

    if (hasErrors) {
      return;
    }

    setInternalLoading(true);
    try {
      const dataToSubmit: AgentCreateFormInputValues = {
        ...formValues,
        agencyId: selectedAgency?.value || "",
      };
      onSubmit(dataToSubmit);

      setFormValues({
        fullName: "",
        phone: "",
        mobile: "",
        email: "",
        photo: "",
        agencyId: "",
      });
      setSelectedAgency(null);
      setTouched({
        fullName: false,
        phone: false,
        mobile: false,
        email: false,
        agencyId: false,
      });
      setErrors({});
      formRef.current?.reset();
    } catch (error) {
      console.error("Submission error:", error);
      setErrors((prev) => ({ ...prev, submit: "Failed to register agent." }));
    } finally {
      setInternalLoading(false);
    }
  };

  const handleBlur = (fieldName: keyof TouchedState) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));

    if (fieldName === "agencyId") {
      setErrors((prev) => ({
        ...prev,
        agencyId: selectedAgency ? "" : "Agency is required",
      }));
    } else if (
      fieldName === "fullName" ||
      fieldName === "email" ||
      fieldName === "phone" ||
      fieldName === "mobile"
    ) {
      // Only call validateField with fields it supports
      const error = validateField(fieldName, formValues[fieldName]);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleStringChange = (
    fieldName: keyof Omit<TouchedState, "agencyId">,
    value: string,
  ) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
    if (touched[fieldName]) {
      // Only validate fields that validateField can handle
      if (
        fieldName === "fullName" ||
        fieldName === "email" ||
        fieldName === "phone" ||
        fieldName === "mobile"
      ) {
        const error = validateField(fieldName, value);
        setErrors((prev) => ({ ...prev, [fieldName]: error }));
      }
    }
  };

  const handleAgencyChange = (e: { value: AgencyOption | null }) => {
    setSelectedAgency(e.value);
    if (touched.agencyId) {
      setErrors((prev) => ({
        ...prev,
        agencyId: e.value ? "" : "Agency is required",
      }));
    }
  };

  const showLoader = isLoading || internalLoading;

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Agent Registration Form
        </h3>
      </div>
      {showLoader ? (
        <Loader />
      ) : (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5.5 p-6.5"
        >
          {errors.submit && (
            <div className="mb-4 text-center text-red-500">{errors.submit}</div>
          )}
          {errors.agencyLoad && (
            <div className="mb-4 text-center text-orange-500">
              {errors.agencyLoad}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2 md:grid-cols-3">
            <div className="field">
              <label
                htmlFor="fullName"
                className="mb-3 block text-sm font-medium text-black dark:text-white"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                value={formValues.fullName}
                onChange={(e) => handleStringChange("fullName", e.target.value)}
                onBlur={() => handleBlur("fullName")}
                placeholder="Enter full name"
                required
                className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${touched.fullName && errors.fullName ? "p-invalid border-red-500" : "border-stroke"}`}
              />
              {touched.fullName && errors.fullName && (
                <small className="p-error mt-1 block text-red-500">
                  {errors.fullName}
                </small>
              )}
            </div>

            <EmailField
              id="email"
              label="Email"
              value={formValues.email || ""}
              onChange={(value: string) => handleStringChange("email", value)}
              onBlur={() => handleBlur("email")}
              error={touched.email ? errors.email : undefined}
              className="w-full"
              pt={{
                root: {
                  className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary border-stroke`,
                },
              }}
            />

            <PhoneNumberField
              id="phone"
              label="Phone"
              value={formValues.phone || ""}
              onChange={(value: string) => handleStringChange("phone", value)}
              onBlur={() => handleBlur("phone")}
              error={touched.phone ? errors.phone : undefined}
              className="w-full"
              keyfilter="num"
              pt={{
                root: {
                  className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary border-stroke`,
                },
              }}
            />

            <PhoneNumberField
              id="mobile"
              label="Mobile"
              value={formValues.mobile || ""}
              onChange={(value: string) => handleStringChange("mobile", value)}
              onBlur={() => handleBlur("mobile")}
              error={touched.mobile ? errors.mobile : undefined}
              className="w-full"
              keyfilter="num"
              pt={{
                root: {
                  className: `p-inputtext w-full rounded border-[1.5px] bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary border-stroke`,
                },
              }}
            />

            <div className="field">
              <label
                htmlFor="agencyId"
                className="mb-3 block text-sm font-medium text-black dark:text-white"
              >
                Agency <span className="text-red-500">*</span>
              </label>
              <Dropdown
                inputId="agencyId"
                value={selectedAgency}
                onChange={handleAgencyChange}
                options={agencies}
                optionLabel="label"
                placeholder="Select an Agency"
                required
                filter
                filterBy="label"
                emptyFilterMessage="No agencies found"
                emptyMessage={
                  loadingAgencies
                    ? "Loading agencies..."
                    : "No agencies available"
                }
                loading={loadingAgencies}
                onBlur={() => handleBlur("agencyId")}
                className={`w-full rounded border-[1.5px] bg-transparent outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${touched.agencyId && errors.agencyId ? "p-invalid border-red-500" : "border-stroke"}`}
                pt={{}}
              />
              {touched.agencyId && errors.agencyId && (
                <small className="p-error mt-1 block text-red-500">
                  {errors.agencyId}
                </small>
              )}
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={showLoader}
              className="rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {showLoader ? "Saving..." : "Register Agent"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AgentCreateForm;
