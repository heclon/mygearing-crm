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
  setToastMessage: (message: string) => void;
  setToastSeverity: (severity: SeverityType) => void;
  setShowToast: (show: boolean) => void;
}

export default function DeveloperDataTable({
  developers,
  loading,
  setToastMessage,
  setToastSeverity,
  setShowToast,
}: DeveloperDataTableProps) {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phone: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    return !phone || /^[0-9]+$/.test(phone);
  };

  const validateWebsite = (website: string): boolean => {
    if (!website) return true; // Empty websites are valid (optional field)
    return /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(\/[a-zA-Z0-9-._~:/?#[\]@!$&'()*+,;=]*)?$/.test(
      website,
    );
  };

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!developers) return;

    let { newData } = e;

    console.log("Row edit event:", e);
    console.log("New data received:", JSON.stringify(newData, null, 2));

    // Validate data before saving
    const isEmailValid = validateEmail(newData.email);
    const isPhoneValid = validatePhone(newData.phone);
    const isWebsiteValid = validateWebsite(newData.website || "");

    if (!isEmailValid || !isPhoneValid || !isWebsiteValid) {
      let errorMessage = "Please correct the following:";
      if (!isEmailValid) errorMessage += "\n- Invalid email format";
      if (!isPhoneValid)
        errorMessage +=
          "\n- Phone number should only contain numbers, spaces, and symbols ()+-";
      if (!isWebsiteValid) errorMessage += "\n- Invalid website URL format";

      console.error("Validation errors:", errorMessage);
      setToastMessage(errorMessage);
      setToastSeverity(SeverityType.ERROR);
      setShowToast(false);
      setTimeout(() => setShowToast(true), 0);
      return;
    }

    try {
      const developerToUpdate = {
        developerId: newData.developerId,
        name: newData.name,
        phone: newData.phone || "123",
        email: newData.email,
        accountId: newData.accountId || "123",
        website: newData.website,
      };

      console.log("Updating Developer:", developerToUpdate);

      const { data: updatedDeveloper, errors } =
        await client.models.Developer.update(developerToUpdate);

      if (errors) {
        console.error("Errors updating developer:", errors);
        setToastMessage("Error updating Developer");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(false);
        setTimeout(() => setShowToast(true), 0);
        return;
      }

      console.log("Developer updated successfully:", updatedDeveloper);

      setShowToast(false);
      setToastMessage("");

      setTimeout(() => {
        setToastMessage("Developer updated successfully!");
        setToastSeverity(SeverityType.SUCCESS);
        setShowToast(true);
      }, 100);
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      setShowToast(false);
      setToastMessage("");
      setTimeout(() => {
        setToastMessage("Error updating Developer");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
      }, 100);
    }
  };

  const textEditor = (options: ColumnEditorOptions) => {
    return (
      <InputText
        type="text"
        value={options.value || ""}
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
          value={options.value || ""}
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
          value={options.value || ""}
          onChange={(e) => {
            // Only allow numeric characters
            const numericValue = e.target.value.replace(/[^0-9]/g, "");
            options.editorCallback!(numericValue);
          }}
          className={`w-full ${!isValid ? "p-invalid" : ""}`}
        />
        <InputIcon
          className={`${!isValid ? "pi pi-exclamation-circle text-red-500" : ""}`}
        />
      </IconField>
    );
  };

  const websiteEditor = (options: ColumnEditorOptions) => {
    const isValid = !options.value || validateWebsite(options.value);

    return (
      <IconField iconPosition="right" className="w-full">
        <InputText
          type="text"
          value={options.value || ""}
          onChange={(e) => {
            options.editorCallback!(e.target.value);
          }}
          className={`w-full ${!isValid ? "p-invalid" : ""}`}
          placeholder="https://example.com"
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
          <Loader />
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
              editor={(options) => websiteEditor(options)}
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
}
