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

const client = generateClient<Schema>();

interface Developer {
  developerId: string;
  name: string;
  description?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  foundedYear?: number;
  active: boolean;
  logoUrl?: string;
}

interface DeveloperDataTableProps {
  developers: Developer[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

const DeveloperDataTable: React.FC<DeveloperDataTableProps> = ({
  developers,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phone: { value: null, matchMode: FilterMatchMode.CONTAINS },
    address: { value: null, matchMode: FilterMatchMode.CONTAINS },
    foundedYear: { value: null, matchMode: FilterMatchMode.EQUALS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!developers) return;

    let { newData, index } = e;

    try {
      const developerToUpdate = {
        developerId: newData.developerId,
        name: newData.name,
        description: newData.description,
        address: newData.address,
        phone: newData.phone,
        email: newData.email,
        website: newData.website,
        foundedYear: newData.foundedYear,
        active: newData.active,
        logoUrl: newData.logoUrl,
      };

      console.log("Updating Developer:", developerToUpdate);

      const { data: updatedDeveloper, errors } =
        await client.models.Developer.update(developerToUpdate);

      if (errors) {
        console.error("Errors updating developer:", errors);
        showToast(SeverityType.ERROR, "Error", "Error updating Developer");
        return;
      }

      console.log("Developer updated successfully:", updatedDeveloper);

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Developer updated successfully!",
      );
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      showToast(SeverityType.ERROR, "Error", "Error updating Developer");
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

  const activeBodyTemplate = (rowData: Developer) => {
    return rowData.active ? "Yes" : "No";
  };

  const header = renderHeader();

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Developer Management
        </h3>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="flex h-80 items-center justify-center">
            <Loader />
          </div>
        ) : (
          <DataTable
            value={developers}
            dataKey="developerId"
            editMode="row"
            filters={filters}
            globalFilterFields={[
              "name",
              "email",
              "phone",
              "address",
              "website",
            ]}
            emptyMessage="No developers found."
            filterDisplay="row"
            header={header}
            removableSort
            stripedRows
            showGridlines
            className="w-full"
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25, 50]}
            onRowEditComplete={onRowEditComplete}
            tableStyle={{ minWidth: "50rem" }}
          >
            <Column
              field="name"
              header="Company Name"
              sortable
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="email"
              header="Email"
              sortable
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="phone"
              header="Phone"
              sortable
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="address"
              header="Address"
              sortable
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="website"
              header="Website"
              sortable
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="foundedYear"
              header="Founded"
              sortable
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="active"
              header="Active"
              body={activeBodyTemplate}
              sortable
            ></Column>
            <Column
              rowEditor
              headerStyle={{ width: "10%", minWidth: "8rem" }}
              bodyStyle={{ textAlign: "center" }}
            ></Column>
          </DataTable>
        )}
      </div>
    </div>
  );
};

export default DeveloperDataTable;
