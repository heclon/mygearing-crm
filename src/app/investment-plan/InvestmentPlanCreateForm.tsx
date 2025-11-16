"use client";
import React, { useState, useRef, useEffect } from "react";
import { Formik, Form, FormikProps } from "formik";
import * as Yup from "yup";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dropdown } from "primereact/dropdown";
import { createClient } from "@/lib/supabase/client";

export interface InvestmentPlanCreateFormInputValues {
  investmentPlanId?: string;
  customerId: string;
  legalEntityId: string;
  propertyId?: string;
  notes?: string;
}

interface InvestmentPlanCreateFormProps {
  onSubmit: (data: InvestmentPlanCreateFormInputValues) => void;
  isLoading?: boolean;
}

interface Option {
  value: string;
  label: string;
}

// Define validation schema using Yup
const validationSchema = Yup.object().shape({
  customerId: Yup.string().required("Customer is required"),
  legalEntityId: Yup.string().required("Legal Entity is required"),
  propertyId: Yup.string().required("Property is required"),
  notes: Yup.string().required("Notes are required"),
});

const InvestmentPlanCreateForm: React.FC<InvestmentPlanCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [customers, setCustomers] = useState<Option[]>([]);
  const [legalEntities, setLegalEntities] = useState<Option[]>([]);
  const [properties, setProperties] = useState<Option[]>([]);

  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [loadingLegalEntities, setLoadingLegalEntities] = useState(true);
  const [loadingProperties, setLoadingProperties] = useState(true);

  const formRef = useRef<HTMLFormElement>(null);
  const supabase = createClient();

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoadingCustomers(true);
      try {
        const { data, error } = await supabase.from("customers").select("*");
        if (error) {
          console.error("Error fetching customers:", error);
          return;
        }

        const formattedCustomers = (data || []).map((customer) => ({
          value: customer.customer_id,
          label: customer.full_name || "Unknown Customer",
        }));
        setCustomers(formattedCustomers);
      } catch (error) {
        console.error("Error fetching customers:", error);
      } finally {
        setLoadingCustomers(false);
      }
    };

    const fetchLegalEntities = async () => {
      setLoadingLegalEntities(true);
      try {
        const { data, error } = await supabase
          .from("legal_entities")
          .select("*");
        if (error) {
          console.error("Error fetching legal entities:", error);
          return;
        }

        const formattedLegalEntities = (data || []).map((entity) => ({
          value: entity.legal_entity_id,
          label: entity.name || "Unknown Legal Entity",
        }));
        setLegalEntities(formattedLegalEntities);
      } catch (error) {
        console.error("Error fetching legal entities:", error);
      } finally {
        setLoadingLegalEntities(false);
      }
    };

    const fetchProperties = async () => {
      setLoadingProperties(true);
      try {
        const { data, error } = await supabase.from("properties").select("*");
        if (error) {
          console.error("Error fetching properties:", error);
          return;
        }

        const formattedProperties = (data || []).map((property) => ({
          value: property.property_id,
          label:
            `${property.street_number || ""} ${property.street_name || ""} ${property.suburb || ""}`.trim() ||
            "Unknown Property",
        }));
        setProperties(formattedProperties);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoadingProperties(false);
      }
    };

    fetchCustomers();
    fetchLegalEntities();
    fetchProperties();
  }, [supabase]);

  const initialValues: InvestmentPlanCreateFormInputValues = {
    customerId: "",
    legalEntityId: "",
    propertyId: "",
    notes: "",
  };

  const handleFormSubmit = async (
    values: InvestmentPlanCreateFormInputValues,
  ) => {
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
          Investment Plan Registration Form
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
          }: FormikProps<InvestmentPlanCreateFormInputValues>) => (
            <Form ref={formRef} className="flex flex-col gap-5.5 p-6.5">
              <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Customer <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="customerId"
                      name="customerId"
                      value={values.customerId}
                      onChange={(e) => setFieldValue("customerId", e.value)}
                      options={customers}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select a Customer"
                      filter
                      filterBy="label"
                      className={`w-full ${
                        touched.customerId && errors.customerId
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(touched.customerId && errors.customerId)}
                      style={
                        touched.customerId && errors.customerId
                          ? {
                              border: "2px solid red",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                      emptyFilterMessage="No customers found"
                      emptyMessage={
                        loadingCustomers
                          ? "Loading customers..."
                          : "No customers available"
                      }
                      loading={loadingCustomers}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.customerId && errors.customerId && (
                      <span className="text-sm text-danger">
                        {errors.customerId}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Legal Entity <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="legalEntityId"
                      name="legalEntityId"
                      value={values.legalEntityId}
                      onChange={(e) => setFieldValue("legalEntityId", e.value)}
                      options={legalEntities}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select a Legal Entity"
                      filter
                      filterBy="label"
                      className={`w-full ${
                        touched.legalEntityId && errors.legalEntityId
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(
                        touched.legalEntityId && errors.legalEntityId,
                      )}
                      style={
                        touched.legalEntityId && errors.legalEntityId
                          ? {
                              border: "2px solid red",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                      emptyFilterMessage="No legal entities found"
                      emptyMessage={
                        loadingLegalEntities
                          ? "Loading legal entities..."
                          : "No legal entities available"
                      }
                      loading={loadingLegalEntities}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.legalEntityId && errors.legalEntityId && (
                      <span className="text-sm text-danger">
                        {errors.legalEntityId}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Property <span className="text-danger">*</span>
                  </label>
                  <div style={fieldStyle}>
                    <Dropdown
                      id="propertyId"
                      name="propertyId"
                      value={values.propertyId}
                      onChange={(e) => setFieldValue("propertyId", e.value)}
                      options={properties}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select a Property"
                      filter
                      filterBy="label"
                      className={`w-full ${
                        touched.propertyId && errors.propertyId
                          ? "border-danger focus:border-danger active:border-danger"
                          : "border-stroke focus:border-primary active:border-primary"
                      }`}
                      invalid={Boolean(touched.propertyId && errors.propertyId)}
                      style={
                        touched.propertyId && errors.propertyId
                          ? {
                              border: "2px solid red",
                              borderRadius: "6px",
                              width: "100%",
                            }
                          : { width: "100%" }
                      }
                      emptyFilterMessage="No properties found"
                      emptyMessage={
                        loadingProperties
                          ? "Loading properties..."
                          : "No properties available"
                      }
                      loading={loadingProperties}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div className="mt-1 min-h-[24px]">
                    {touched.propertyId && errors.propertyId && (
                      <span className="text-sm text-danger">
                        {errors.propertyId}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="mb-2.5 block text-sm font-medium text-black dark:text-white">
                    Notes <span className="text-danger">*</span>
                  </label>
                  <InputTextarea
                    id="notes"
                    name="notes"
                    value={values.notes}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter notes"
                    rows={5}
                    className={`w-full rounded bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${
                      touched.notes && errors.notes
                        ? "border-danger focus:border-danger active:border-danger"
                        : "border-[1.5px] border-stroke"
                    }`}
                    style={
                      touched.notes && errors.notes
                        ? {
                            border: "2px solid red",
                            borderRadius: "6px",
                          }
                        : {}
                    }
                  />
                  <div className="mt-1 min-h-[24px]">
                    {touched.notes && errors.notes && (
                      <span className="text-sm text-danger">
                        {errors.notes}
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

export default InvestmentPlanCreateForm;
