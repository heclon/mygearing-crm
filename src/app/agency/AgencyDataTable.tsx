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
import { Checkbox } from "primereact/checkbox";

const client = generateClient<Schema>();
interface Agency {
  agencyId: string;
  name: string;
  email: string;
  abn: string;
  phone: string;
  address?: string;
  isBranch: boolean;
}

interface AgencyDataTableProps {
  agencies: Agency[];
  loading: boolean;
  setToastMessage: (message: string) => void;
  setToastSeverity: (severity: SeverityType) => void;
  setShowToast: (show: boolean) => void;
}

const AgencyDataTable: React.FC<AgencyDataTableProps> = ({
  agencies,
  loading,
  setToastMessage,
  setToastSeverity,
  setShowToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    abn: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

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

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!agencies) return;

    let { newData, index } = e;

    // Validate email before saving
    const isEmailValid = validateEmail(newData.email);

    if (!isEmailValid) {
      setToastMessage("Invalid email format");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(false); // Reset first
      setTimeout(() => setShowToast(true), 0); // Then show
      return;
    }

    try {
      const agencyToUpdate = {
        agencyId: newData.agencyId,
        name: newData.name,
        email: newData.email,
        abn: newData.abn,
        phone: newData.phone,
        address: newData.address,
        isBranch: newData.isBranch,
      };

      console.log("Updating Agency:", agencyToUpdate);

      const { data: updatedAgency, errors } =
        await client.models.Agency.update(agencyToUpdate);

      if (errors) {
        console.error("Errors updating customer:", errors);
        setToastMessage("Error updating Customer");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(false); // Reset first
        setTimeout(() => setShowToast(true), 0); // Then show
        return;
      }

      console.log("Agency updated successfully:", updatedAgency);

      // Reset toast state first
      setShowToast(false);
      setToastMessage("");

      // Then set new toast values in next tick
      setTimeout(() => {
        setToastMessage("Agency updated successfully!");
        setToastSeverity(SeverityType.SUCCESS);
        setShowToast(true);
      }, 100);
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      setShowToast(false);
      setToastMessage("");
      setTimeout(() => {
        setToastMessage("Error updating Customer");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
      }, 100);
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

  const isBranchEditor = (options: ColumnEditorOptions) => {
    return (
      <Checkbox
        inputId="isBranch"
        checked={options.value}
        onChange={(e) =>
          options.editorCallback && options.editorCallback(e.checked)
        }
      />
    );
  };

  const header = renderHeader();

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Agencies
        </h3>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="flex h-80 items-center justify-center">
            <Loader />
          </div>
        ) : (
          <DataTable
            value={agencies}
            dataKey="agencyId"
            editMode="row"
            filters={filters}
            globalFilterFields={["name", "email", "abn", "phone"]}
            emptyMessage="No agencies found."
            header={header}
            removableSort
            stripedRows
            className="w-full"
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25, 50]}
            loading={loading}
            onRowEditComplete={onRowEditComplete}
            tableStyle={{ minWidth: "50rem" }}
          >
            <Column
              field="name"
              header="Name"
              sortable
              style={{ width: "20%" }}
              editor={(options) => textEditor(options)}
            />
            <Column
              field="email"
              header="Email"
              sortable
              style={{ width: "20%" }}
              editor={(options) => emailEditor(options)}
            />
            <Column
              field="abn"
              header="ABN"
              sortable
              style={{ width: "15%" }}
              editor={(options) => textEditor(options)}
            />
            <Column
              field="phone"
              header="Phone"
              sortable
              style={{ width: "15%" }}
              editor={(options) => textEditor(options)}
            />
            <Column
              field="isBranch"
              header="Branch Office"
              body={(rowData) => (rowData.isBranch ? "Yes" : "No")}
              sortable
              style={{ width: "15%" }}
              editor={(options) => isBranchEditor(options)}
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

export default AgencyDataTable;
