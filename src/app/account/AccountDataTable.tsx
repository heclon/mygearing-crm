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

interface Account {
  accountId: string;
  name: string;
  accountType: "Individual" | "Company" | "Trust" | "SMSF";
  email?: string;
  phone?: string;
  mobile?: string;
  abn?: string;
}

interface AccountDataTableProps {
  accounts: Account[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

const AccountDataTable: React.FC<AccountDataTableProps> = ({
  accounts,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phone: { value: null, matchMode: FilterMatchMode.CONTAINS },
    accountType: { value: null, matchMode: FilterMatchMode.EQUALS },
    abn: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!accounts) return;

    let { newData, index } = e;

    try {
      const accountToUpdate = {
        accountId: newData.accountId,
        name: newData.name,
        accountType: newData.accountType,
        email: newData.email,
        phone: newData.phone,
        mobile: newData.mobile,
        abn: newData.abn,
      };

      console.log("Updating Account:", accountToUpdate);

      const { data: updatedAccount, errors } =
        await client.models.Account.update(accountToUpdate);

      if (errors) {
        console.error("Error in onRowEditComplete:", errors);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to update account information.",
        );
        return;
      }

      console.log("Account updated successfully:", updatedAccount);

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Account updated successfully!",
      );
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      showToast(
        SeverityType.ERROR,
        "Error",
        "An unexpected error occurred while updating the account.",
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

  const header = renderHeader();

  return (
    <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 pt-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <div className="mb-6 flex items-center justify-between">
        <h4 className="text-xl font-semibold text-black dark:text-white">
          All Accounts
        </h4>
      </div>

      <div className="p-4">
        {loading ? (
          <div className="flex h-80 items-center justify-center">
            <Loader />
          </div>
        ) : (
          <DataTable
            value={accounts}
            dataKey="accountId"
            filters={filters}
            globalFilterFields={["name", "email", "phone", "type", "abn"]}
            emptyMessage="No accounst found."
            editMode="row"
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
              editor={(options) => textEditor(options)}
            ></Column>
            <Column
              field="accountType"
              header="accountType"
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
              field="mobile"
              header="Mobile"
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

export default AccountDataTable;
