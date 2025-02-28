"use client";
import React, { useState } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { SeverityType } from "@/components/Toast/Basic";
import { InputText } from "primereact/inputtext";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { FilterMatchMode } from "primereact/api";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";

const client = generateClient<Schema>();

interface Customer {
  customerId: string;
  fullName: string;
  abn: string;
  mobile: string;
  email: string;
}

interface InvestorProfileDataTableProps {
  customers: Customer[];
  loading: boolean;
  setToastMessage: (message: string) => void;
  setToastSeverity: (severity: SeverityType) => void;
  setShowToast: (show: boolean) => void;
}

export default function InvestorProfileDataTable({
  customers,
  loading,
  setToastMessage,
  setToastSeverity,
  setShowToast,
}: InvestorProfileDataTableProps) {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    fullName: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    abn: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.EQUALS },
    mobile: { value: null, matchMode: FilterMatchMode.EQUALS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!customers) return;

    let { newData, index } = e;

    try {
      const investorProfileToUpdate = {
        customerId: newData.customerId,
        fullName: newData.fullName,
        abn: newData.abn,
        mobile: newData.mobile,
        email: newData.email,
      };

      console.log("Updating Investor Profile:", investorProfileToUpdate);

      const { data: updatedCustomer, errors } =
        await client.models.Customer.update(investorProfileToUpdate);

      if (errors) {
        console.error("Errors updating customer:", errors);
        setToastMessage("Error updating Customer");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(false); // Reset first
        setTimeout(() => setShowToast(true), 0); // Then show
        return;
      }

      console.log("Investor Profile updated successfully:", updatedCustomer);

      // Reset toast state first
      setShowToast(false);
      setToastMessage("");

      // Then set new toast values in next tick
      setTimeout(() => {
        setToastMessage("Investor Profile updated successfully!");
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
        <h3 className="font-medium text-black dark:text-white">
          Investor Profile Management
        </h3>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="flex h-80 items-center justify-center">
            <Loader />
          </div>
        ) : (
          <DataTable
            value={customers}
            dataKey="customerId"
            editMode="row"
            filters={filters}
            globalFilterFields={["fullName", "abn", "email", "mobile"]}
            emptyMessage="No investor profiles found."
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
              field="fullName"
              header="Full Name"
              sortable
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="abn"
              header="ABN"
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
              field="mobile"
              header="Mobile"
              sortable
              editor={(options) => textEditor(options)}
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
}
