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
  phone: string;
  email: string;
  website?: string;
  active?: boolean;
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
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  // Validate email format
  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Validate phone (numbers only)
  const validatePhone = (phone: string): boolean => {
    return !phone || /^[0-9\s()+\-]*$/.test(phone);
  };

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!developers) return;

    let { newData, index } = e;

    // Log the received data
    console.log("Row edit event:", e);
    console.log("New data received:", JSON.stringify(newData, null, 2));
    console.log("Developer ID:", newData.developerId);
    console.log("All available fields:", Object.keys(newData));

    try {
      // Basic validation first
      if (!newData.name?.trim()) {
        showToast(SeverityType.ERROR, "Validation Error", "Name is required");
        return;
      }

      if (!newData.email?.trim()) {
        showToast(SeverityType.ERROR, "Validation Error", "Email is required");
        return;
      }

      if (!validateEmail(newData.email)) {
        showToast(
          SeverityType.ERROR,
          "Validation Error",
          "Invalid email format",
        );
        return;
      }

      if (newData.phone && !validatePhone(newData.phone)) {
        showToast(
          SeverityType.ERROR,
          "Validation Error",
          "Phone should contain only digits, spaces, and common symbols",
        );
        return;
      }

      const developerToUpdate = {
        developerId: newData.developerId,
        name: newData.name,
        phone: newData.phone,
        email: newData.email,
        website: newData.website,
      };

      console.log(
        "Updating Developer object:",
        JSON.stringify(developerToUpdate, null, 2),
      );
      console.log(
        "Developer schema fields available in model:",
        Object.keys(client.models.Developer),
      );

      try {
        console.log("Attempting update operation...");
        const result = await client.models.Developer.update(developerToUpdate);
        console.log("Update operation returned:", result);

        const { data: updatedDeveloper, errors } = result;

        if (errors) {
          console.error("Errors updating developer:", errors);
          console.error("Error details:", JSON.stringify(errors, null, 2));
          showToast(SeverityType.ERROR, "Error", "Error updating Developer");
          return;
        }

        console.log("Developer updated successfully:", updatedDeveloper);
        showToast(
          SeverityType.SUCCESS,
          "Success",
          "Developer updated successfully!",
        );
      } catch (updateError) {
        console.error("Error during update operation:", updateError);
        console.error("Error type:", typeof updateError);
        console.error(
          "Error stringified:",
          JSON.stringify(updateError, null, 2),
        );
        if (updateError instanceof Error) {
          console.error("Error name:", updateError.name);
          console.error("Error message:", updateError.message);
          console.error("Error stack:", updateError.stack);
        }
        showToast(SeverityType.ERROR, "Error", "Error during update operation");
      }
    } catch (error) {
      console.error("Error in validation or preparation stage:", error);
      if (error instanceof Error) {
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
      }
      showToast(SeverityType.ERROR, "Error", "Failed to process update");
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

  const emailEditor = (options: ColumnEditorOptions) => {
    const isValid = !options.value || validateEmail(options.value);

    return (
      <IconField iconPosition="right" className="w-full">
        <InputText
          type="text"
          value={options.value}
          onChange={(e) => {
            options.editorCallback!(e.target.value);
          }}
          className={`w-full ${!isValid ? "p-invalid" : ""}`}
        />
        <InputIcon
          className={`${!isValid ? "pi pi-exclamation-circle text-red-500" : ""}`}
        />
      </IconField>
    );
  };

  const phoneEditor = (options: ColumnEditorOptions) => {
    const isValid = !options.value || validatePhone(options.value);

    return (
      <IconField iconPosition="right" className="w-full">
        <InputText
          type="text"
          value={options.value}
          onChange={(e) => {
            options.editorCallback!(e.target.value);
          }}
          className={`w-full ${!isValid ? "p-invalid" : ""}`}
        />
        <InputIcon
          className={`${!isValid ? "pi pi-exclamation-circle text-red-500" : ""}`}
        />
      </IconField>
    );
  };

  // // Active status template
  // const activeBodyTemplate = (rowData: Developer) => {
  //   return (
  //     <div className="flex justify-center">
  //       <span
  //         className={`rounded-full px-3 py-1 text-xs font-medium ${
  //           rowData.active
  //             ? "bg-success/10 text-success"
  //             : "bg-danger/10 text-danger"
  //         }`}
  //       >
  //         {rowData.active ? "Active" : "Inactive"}
  //       </span>
  //     </div>
  //   );
  // };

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

  const header = renderHeader();

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">Developers</h3>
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
            globalFilterFields={["name", "email", "phone", "website"]}
            emptyMessage="No developers found."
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
              field="name"
              header="Company Name"
              sortable
              editor={(options) => textEditor(options)}
            />
            <Column
              field="email"
              header="Email"
              sortable
              editor={(options) => emailEditor(options)}
            />
            <Column
              field="phone"
              header="Phone"
              sortable
              editor={(options) => phoneEditor(options)}
            />
            <Column
              field="website"
              header="Website"
              sortable
              editor={(options) => textEditor(options)}
            />
            {/* <Column
              field="active"
              header="Status"
              body={activeBodyTemplate}
              sortable
            ></Column> */}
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

export default DeveloperDataTable;
