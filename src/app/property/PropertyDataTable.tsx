"use client";
import React, { useState } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { SeverityType } from "@/components/Toast/Basic";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";

const client = generateClient<Schema>();

interface Property {
  propertyId: string;
  type: "House" | "Apartment" | "Commercial";
  address: string;
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;
  garage?: number;
  balcony: boolean;
  airCon: boolean;
  openLiving: boolean;
  value?: number;
  sizeSquareMeters?: number;
  projectId?: string;
}

interface PropertyDataTableProps {
  properties: Property[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

const PropertyDataTable: React.FC<PropertyDataTableProps> = ({
  properties,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    title: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    address: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    propertyType: { value: null, matchMode: FilterMatchMode.EQUALS },
    status: { value: null, matchMode: FilterMatchMode.EQUALS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!properties) return;

    let { newData, index } = e;

    try {
      const propertyToUpdate = {
        propertyId: newData.propertyId,
        type: newData.type,
        address: newData.address,
        bedrooms: newData.bedrooms || 0,
        bathrooms: newData.bathrooms || 0,
        parking: newData.parking || 0,
        garage: newData.garage || 0,
        balcony: newData.balcony,
        airCon: newData.airCon,
        openLiving: newData.openLiving,
        value: newData.value || 0,
        sizeSquareMeters: newData.sizeSquareMeters || 0,
        projectId: newData.projectId,
      };

      console.log("Updating Property:", propertyToUpdate);

      const { data: updatedProperty, errors } =
        await client.models.Property.update(propertyToUpdate);

      if (errors) {
        console.error("Errors updating property:", errors);
        showToast(SeverityType.ERROR, "Error", "Error updating Property");
        return;
      }

      console.log("Property updated successfully:", updatedProperty);

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Property updated successfully!",
      );
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      showToast(SeverityType.ERROR, "Error", "Error updating Property");
    }
  };

  const textEditor = (options: ColumnEditorOptions) => {
    return (
      <InputText
        type="text"
        value={options.value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          options.editorCallback!(e.target.value)
        }
      />
    );
  };

  const numberEditor = (options: ColumnEditorOptions, field: string) => {
    return (
      <InputNumber
        value={options.rowData[field]}
        onValueChange={(e) => {
          const intValue = Math.round(e.value ?? 0);
          options.editorCallback?.(intValue);
        }}
        mode="decimal"
        useGrouping={false}
        minFractionDigits={0}
        maxFractionDigits={0}
      />
    );
  };

  const typeEditor = (options: ColumnEditorOptions) => {
    const propertyTypeOptions = [
      { label: "House", value: "House" },
      { label: "Apartment", value: "Apartment" },
      { label: "Commercial", value: "Commercial" },
    ];

    return (
      <div className="flex justify-center">
        <Dropdown
          value={options.value}
          options={propertyTypeOptions}
          onChange={(e) => options.editorCallback!(e.value)}
          placeholder="Select Type"
          className="w-full"
        />
      </div>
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
      <div className="justify-content-end flex">
        <IconField iconPosition="left">
          <InputIcon className="pi pi-search" />
          <InputText
            value={globalFilterValue}
            onChange={onGlobalFilterChange}
            placeholder="Keyword Search"
          />
        </IconField>
      </div>
    );
  };

  const formatCurrency = (value: number) => {
    return value.toLocaleString("en-AU", {
      style: "currency",
      currency: "AUD",
    });
  };

  const priceBodyTemplate = (rowData: Property) => {
    return formatCurrency(rowData.value || 0);
  };

  const header = renderHeader();

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Properties
        </h3>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="flex h-80 items-center justify-center">
            <Loader />
          </div>
        ) : (
          <DataTable
            value={properties}
            dataKey="propertyId"
            editMode="row"
            filters={filters}
            globalFilterFields={[
              "type",
              "address",
              "value",
              "bedrooms",
              "bathrooms",
            ]}
            emptyMessage="No properties found."
            filterDisplay="row"
            header={header}
            removableSort
            stripedRows
            className="w-full"
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25, 50]}
            onRowEditComplete={onRowEditComplete}
            tableStyle={{ minWidth: "50rem" }}
          >
            <Column
              field="type"
              header="Type"
              sortable
              editor={(options) => typeEditor(options)}
            />
            <Column
              field="address"
              header="Address"
              sortable
              editor={(options) => textEditor(options)}
            />
            <Column
              field="value"
              header="Value"
              sortable
              body={priceBodyTemplate}
              editor={(options) => numberEditor(options, "value")}
            />
            <Column
              field="bedrooms"
              header="Beds"
              sortable
              editor={(options) => numberEditor(options, "bedrooms")}
            />
            <Column
              field="bathrooms"
              header="Baths"
              sortable
              editor={(options) => numberEditor(options, "bathrooms")}
            />
            <Column
              field="sizeSquareMeters"
              header="Size (m²)"
              sortable
              editor={(options) => numberEditor(options, "sizeSquareMeters")}
            />
            <Column
              rowEditor
              headerStyle={{ width: "10%", minWidth: "8rem" }}
              bodyStyle={{ textAlign: "center" }}
            />
          </DataTable>
        )}
      </div>
    </div>
  );
};

export default PropertyDataTable;
