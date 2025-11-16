"use client";
import React, { useState } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { SeverityType } from "@/components/Toast/Basic";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";
import { createClient } from "@/lib/supabase/client";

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

    // Simple URL validation pattern that requires http:// or https://
    const urlPattern = /^(https?:\/\/)(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/;
    return urlPattern.test(website);
  };

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!developers) return;

    let { newData } = e;

    console.log("Row edit event:", e);
    console.log("New data received:", JSON.stringify(newData, null, 2));

    // If website exists but doesn't have http/https prefix, add https://
    if (newData.website && !newData.website.match(/^https?:\/\//)) {
      newData.website = "https://" + newData.website;
    }

    // Check if website is valid after auto-correction attempt
    const isWebsiteValid = !newData.website || validateWebsite(newData.website);
    if (!isWebsiteValid) {
      setToastMessage(
        "Website must start with http:// or https:// and be a valid URL",
      );
      setToastSeverity(SeverityType.ERROR);
      setShowToast(false);
      setTimeout(() => setShowToast(true), 0);
      return;
    }

    // Other validations
    const isEmailValid = validateEmail(newData.email);
    const isPhoneValid = validatePhone(newData.phone);

    if (!isEmailValid || !isPhoneValid) {
      let errorMessage = "Please correct the following:";
      if (!isEmailValid) errorMessage += "\n- Invalid email format";
      if (!isPhoneValid)
        errorMessage += "\n- Phone should contain only numbers";

      console.error("Validation errors:", errorMessage);
      setToastMessage(errorMessage);
      setToastSeverity(SeverityType.ERROR);
      setShowToast(false);
      setTimeout(() => setShowToast(true), 0);
      return;
    }

    // Proceed with the update only if all validations pass
    const supabase = createClient();
    try {
      const developerToUpdate = {
        developer_id: newData.developerId,
        name: newData.name,
        phone: newData.phone || null,
        email: newData.email,
        account_id: newData.accountId || null,
        website: newData.website || null,
      };

      console.log("Updating Developer:", developerToUpdate);

      const { data: updatedDeveloper, error } = await supabase
        .from("developers")
        .update({
          name: developerToUpdate.name,
          phone: developerToUpdate.phone,
          email: developerToUpdate.email,
          account_id: developerToUpdate.account_id,
          website: developerToUpdate.website,
        })
        .eq("developer_id", developerToUpdate.developer_id)
        .select()
        .single();

      if (error) {
        console.error("Errors updating developer:", error);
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
      <div className="w-full">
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
        {options.value && !validateEmail(options.value) && (
          <small className="p-error mt-1 block">
            Please enter a valid email address
          </small>
        )}
      </div>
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
      <div className="w-full">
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
        {options.value && !validateWebsite(options.value) && (
          <small className="p-error mt-1 block">
            Website must start with http:// or https://
          </small>
        )}
      </div>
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
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Developers
        </h3>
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
