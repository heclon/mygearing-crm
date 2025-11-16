"use client";
import React, { useState, useEffect } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { SeverityType } from "@/components/Toast/Basic";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";
import { Dropdown } from "primereact/dropdown";
import { createClient } from "@/lib/supabase/client";

interface InvestmentPlan {
  investmentPlanId: string;
  customerId: string;
  legalEntityId: string;
  propertyId?: string;
  notes?: string;
}

interface InvestmentPlanDataTableProps {
  investmentPlans: InvestmentPlan[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

interface Option {
  value: string;
  label: string;
}

const InvestmentPlanDataTable: React.FC<InvestmentPlanDataTableProps> = ({
  investmentPlans,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    notes: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const [customers, setCustomers] = useState<Option[]>([]);
  const [legalEntities, setLegalEntities] = useState<Option[]>([]);
  const [properties, setProperties] = useState<Option[]>([]);

  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [loadingLegalEntities, setLoadingLegalEntities] = useState(true);
  const [loadingProperties, setLoadingProperties] = useState(true);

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

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!investmentPlans) return;

    let { newData } = e;

    try {
      const investmentPlanToUpdate = {
        investment_plan_id: newData.investmentPlanId,
        customer_id: newData.customerId,
        legal_entity_id: newData.legalEntityId,
        property_id: newData.propertyId,
        notes: newData.notes,
      };

      console.log("Updating Investment Plan:", investmentPlanToUpdate);

      const { data: updatedInvestmentPlan, error } = await supabase
        .from("investment_plans")
        .update({
          customer_id: investmentPlanToUpdate.customer_id,
          legal_entity_id: investmentPlanToUpdate.legal_entity_id,
          property_id: investmentPlanToUpdate.property_id,
          notes: investmentPlanToUpdate.notes,
        })
        .eq("investment_plan_id", investmentPlanToUpdate.investment_plan_id)
        .select()
        .single();

      if (error) {
        console.error("Error in onRowEditComplete:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to update investment plan information.",
        );
        return;
      }

      console.log(
        "Investment Plan updated successfully:",
        updatedInvestmentPlan,
      );

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Investment Plan updated successfully!",
      );
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      showToast(
        SeverityType.ERROR,
        "Error",
        "An unexpected error occurred while updating the investment plan.",
      );
    }
  };

  const textEditor = (options: ColumnEditorOptions) => {
    return (
      <InputText
        type="text"
        value={options.value}
        onChange={(e) => options.editorCallback!(e.target.value)}
      />
    );
  };

  const textareaEditor = (options: ColumnEditorOptions) => {
    return (
      <InputTextarea
        value={options.value}
        onChange={(e) => options.editorCallback!(e.target.value)}
        rows={3}
      />
    );
  };

  const customerEditor = (options: ColumnEditorOptions) => {
    const customerId = options.rowData ? options.rowData.customerId : "";
    return (
      <Dropdown
        value={customerId}
        options={customers}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select a Customer"
        showClear
      />
    );
  };

  const legalEntityEditor = (options: ColumnEditorOptions) => {
    const legalEntityId = options.rowData ? options.rowData.legalEntityId : "";
    return (
      <Dropdown
        value={legalEntityId}
        options={legalEntities}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select a Legal Entity"
        showClear
      />
    );
  };

  const propertyEditor = (options: ColumnEditorOptions) => {
    const propertyId = options.rowData ? options.rowData.propertyId : "";
    return (
      <Dropdown
        value={propertyId}
        options={properties}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select a Property"
        showClear
      />
    );
  };

  const onGlobalFilterChange = (e: { target: { value: any } }) => {
    const value = e.target.value;
    let _filters = { ...filters };

    _filters["global"].value = value;

    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  const renderHeader = () => {
    return (
      <div className="flex justify-between">
        <IconField iconPosition="left">
          <InputIcon className="pi pi-search" />
          <InputText
            value={globalFilterValue}
            onChange={onGlobalFilterChange}
            placeholder="Keyword search"
          />
        </IconField>
      </div>
    );
  };

  const customerBodyTemplate = (rowData: InvestmentPlan) => {
    const customer = customers.find((c) => c.value === rowData.customerId);
    return customer ? customer.label : "Unknown Customer";
  };

  const legalEntityBodyTemplate = (rowData: InvestmentPlan) => {
    const legalEntity = legalEntities.find(
      (le) => le.value === rowData.legalEntityId,
    );
    return legalEntity ? legalEntity.label : "Unknown Legal Entity";
  };

  const propertyBodyTemplate = (rowData: InvestmentPlan) => {
    if (!rowData.propertyId) return "No Property";
    const property = properties.find((p) => p.value === rowData.propertyId);
    return property ? property.label : "Unknown Property";
  };

  const header = renderHeader();

  return (
    <div className="card rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Investment Plans
        </h3>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <DataTable
          value={investmentPlans}
          editMode="row"
          dataKey="investmentPlanId"
          onRowEditComplete={onRowEditComplete}
          filters={filters}
          filterDisplay="menu"
          globalFilterFields={["notes"]}
          header={header}
          emptyMessage="No investment plans found."
          className="p-datatable-sm"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          tableStyle={{ minWidth: "70rem" }}
          stripedRows
        >
          <Column
            field="customerId"
            header="Customer"
            editor={(options) => customerEditor(options)}
            body={customerBodyTemplate}
            style={{ width: "20%" }}
            sortable
          />
          <Column
            field="legalEntityId"
            header="Legal Entity"
            editor={(options) => legalEntityEditor(options)}
            body={legalEntityBodyTemplate}
            style={{ width: "20%" }}
            sortable
          />
          <Column
            field="propertyId"
            header="Property"
            editor={(options) => propertyEditor(options)}
            body={propertyBodyTemplate}
            style={{ width: "20%" }}
            sortable
          />
          <Column
            field="notes"
            header="Notes"
            editor={(options) => textareaEditor(options)}
            style={{ width: "30%" }}
            sortable
          />
          <Column
            rowEditor
            headerStyle={{ width: "10%", minWidth: "8rem" }}
            bodyStyle={{ textAlign: "center" }}
          />
        </DataTable>
      )}
    </div>
  );
};

export default InvestmentPlanDataTable;
