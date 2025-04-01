"use client";
import React, { useState, useEffect } from "react";
import Loader from "@/components/common/Loader";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dropdown } from "primereact/dropdown";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";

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

const client = generateClient<Schema>();

const InvestmentPlanCreateForm: React.FC<InvestmentPlanCreateFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] =
    useState<InvestmentPlanCreateFormInputValues>({
      customerId: "",
      legalEntityId: "",
      propertyId: "",
      notes: "",
    });

  const [customers, setCustomers] = useState<Option[]>([]);
  const [legalEntities, setLegalEntities] = useState<Option[]>([]);
  const [properties, setProperties] = useState<Option[]>([]);

  const [selectedCustomer, setSelectedCustomer] = useState<Option | null>(null);
  const [selectedLegalEntity, setSelectedLegalEntity] = useState<Option | null>(
    null,
  );
  const [selectedProperty, setSelectedProperty] = useState<Option | null>(null);

  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [loadingLegalEntities, setLoadingLegalEntities] = useState(true);
  const [loadingProperties, setLoadingProperties] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState({
    customerId: false,
    legalEntityId: false,
    propertyId: false,
    notes: false,
  });

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoadingCustomers(true);
      try {
        const { data, errors } = await client.models.Customer.list();
        if (errors) {
          console.error("Error fetching customers:", errors);
          return;
        }

        const formattedCustomers = data.map((customer) => ({
          value: customer.customerId,
          label: customer.fullName || "Unknown Customer",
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
        const { data, errors } = await client.models.LegalEntity.list();
        if (errors) {
          console.error("Error fetching legal entities:", errors);
          return;
        }

        const formattedLegalEntities = data.map((entity) => ({
          value: entity.legalEntityId,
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
        const { data, errors } = await client.models.Property.list();
        if (errors) {
          console.error("Error fetching properties:", errors);
          return;
        }

        const formattedProperties = data.map((property) => ({
          value: property.propertyId,
          label: property.address || "Unknown Property",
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
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTouched({
      customerId: true,
      legalEntityId: true,
      propertyId: true,
      notes: true,
    });

    // Validation
    const newErrors: Record<string, string> = {};
    if (!selectedCustomer) {
      newErrors.customerId = "Customer is required";
    }
    if (!selectedLegalEntity) {
      newErrors.legalEntityId = "Legal Entity is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setLoading(false);
      return;
    }

    onSubmit({
      ...formValues,
      customerId: selectedCustomer?.value || "",
      legalEntityId: selectedLegalEntity?.value || "",
      propertyId: selectedProperty?.value || undefined,
    });

    // Reset form
    setFormValues({
      customerId: "",
      legalEntityId: "",
      propertyId: "",
      notes: "",
    });
    setSelectedCustomer(null);
    setSelectedLegalEntity(null);
    setSelectedProperty(null);
    setTouched({
      customerId: false,
      legalEntityId: false,
      propertyId: false,
      notes: false,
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
          Investment Plan Registration Form
        </h3>
      </div>
      {isLoading ? (
        <Loader />
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5.5 p-6.5">
          <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Customer <span className="text-danger">*</span>
              </label>
              <Dropdown
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.value)}
                options={customers}
                optionLabel="label"
                placeholder="Select a Customer"
                required
                className="p-inputtext-sm w-full"
                filter
                filterBy="label"
                emptyFilterMessage="No customers found"
                emptyMessage="No customers available"
                loading={loadingCustomers}
                onBlur={() => handleBlur("customerId")}
              />
              {touched.customerId && errors.customerId && (
                <small className="p-error mt-1 block">
                  {errors.customerId}
                </small>
              )}
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Legal Entity <span className="text-danger">*</span>
              </label>
              <Dropdown
                value={selectedLegalEntity}
                onChange={(e) => setSelectedLegalEntity(e.value)}
                options={legalEntities}
                optionLabel="label"
                placeholder="Select a Legal Entity"
                required
                className="p-inputtext-sm w-full"
                filter
                filterBy="label"
                emptyFilterMessage="No legal entities found"
                emptyMessage="No legal entities available"
                loading={loadingLegalEntities}
                onBlur={() => handleBlur("legalEntityId")}
              />
              {touched.legalEntityId && errors.legalEntityId && (
                <small className="p-error mt-1 block">
                  {errors.legalEntityId}
                </small>
              )}
            </div>

            <div>
              <label className="mb-2.5 block text-black dark:text-white">
                Property
              </label>
              <Dropdown
                value={selectedProperty}
                onChange={(e) => setSelectedProperty(e.value)}
                options={properties}
                optionLabel="label"
                placeholder="Select a Property"
                className="p-inputtext-sm w-full"
                filter
                filterBy="label"
                emptyFilterMessage="No properties found"
                emptyMessage="No properties available"
                loading={loadingProperties}
                onBlur={() => handleBlur("propertyId")}
              />
            </div>

            <div className="col-span-2">
              <label className="mb-2.5 block text-black dark:text-white">
                Notes
              </label>
              <InputTextarea
                value={formValues.notes}
                onChange={(e) => {
                  setFormValues({ ...formValues, notes: e.target.value });
                }}
                onBlur={() => handleBlur("notes")}
                placeholder="Enter notes"
                rows={5}
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              />
            </div>
          </div>
          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              onClick={() => {
                setFormValues({
                  customerId: "",
                  legalEntityId: "",
                  propertyId: "",
                  notes: "",
                });
                setSelectedCustomer(null);
                setSelectedLegalEntity(null);
                setSelectedProperty(null);
                setTouched({
                  customerId: false,
                  legalEntityId: false,
                  propertyId: false,
                  notes: false,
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

export default InvestmentPlanCreateForm;
