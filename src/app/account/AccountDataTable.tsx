"use client";
import React, { useState, useEffect } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { SeverityType } from "@/components/Toast/Basic";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";
import { Dropdown } from "primereact/dropdown";

const client = generateClient<Schema>();

interface Account {
  accountId: string;
  name: string;
  email: string;
  phone?: string;
  mobile?: string;
  abn?: string;
  accountType?: "INDIVIDUAL" | "COMPANY" | "TRUST" | "SMSF";
  remainingCredits?: number;
  membershipId?: string;
}

interface AccountDataTableProps {
  accounts: Account[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

interface MembershipOption {
  value: string;
  label: string;
}

const accountTypeOptions = [
  { label: "Individual", value: "INDIVIDUAL" },
  { label: "Company", value: "COMPANY" },
  { label: "Trust", value: "TRUST" },
  { label: "SMSF", value: "SMSF" },
];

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
    abn: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");
  const [memberships, setMemberships] = useState<MembershipOption[]>([]);
  const [loadingMemberships, setLoadingMemberships] = useState(true);

  useEffect(() => {
    const fetchMemberships = async () => {
      setLoadingMemberships(true);
      try {
        const { data, errors } = await client.models.Membership.list();
        if (errors) {
          console.error("Error fetching memberships:", errors);
          return;
        }

        const formattedMemberships = data.map((membership) => ({
          value: membership.membershipId,
          label: `${membership.name} ($${membership.priceAUD})`,
        }));

        setMemberships(formattedMemberships);
      } catch (error) {
        console.error("Error fetching memberships:", error);
      } finally {
        setLoadingMemberships(false);
      }
    };

    fetchMemberships();
  }, []);

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!accounts) return;

    let { newData } = e;

    try {
      const accountToUpdate = {
        accountId: newData.accountId,
        name: newData.name,
        email: newData.email,
        phone: newData.phone,
        mobile: newData.mobile,
        abn: newData.abn,
        accountType: newData.accountType,
        remainingCredits: newData.remainingCredits,
        membershipId: newData.membershipId,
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

  const numberEditor = (options: ColumnEditorOptions) => {
    return (
      <InputNumber
        value={options.value}
        onValueChange={(e) => options.editorCallback!(e.value)}
        min={0}
      />
    );
  };

  const accountTypeEditor = (options: ColumnEditorOptions) => {
    return (
      <Dropdown
        value={options.value}
        options={accountTypeOptions}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        placeholder="Select Account Type"
      />
    );
  };

  const membershipEditor = (options: ColumnEditorOptions) => {
    const membershipId = options.rowData ? options.rowData.membershipId : "";
    return (
      <Dropdown
        value={membershipId}
        options={memberships}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select a Membership"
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

  const membershipBodyTemplate = (rowData: Account) => {
    const membership = memberships.find(
      (m) => m.value === rowData.membershipId,
    );
    return membership ? membership.label : "Unknown Membership";
  };

  const accountTypeBodyTemplate = (rowData: Account) => {
    const accountType = accountTypeOptions.find(
      (at) => at.value === rowData.accountType,
    );
    return accountType ? accountType.label : rowData.accountType;
  };

  const header = renderHeader();

  return (
    <div className="card rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Accounts
        </h3>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <DataTable
          value={accounts}
          editMode="row"
          dataKey="accountId"
          onRowEditComplete={onRowEditComplete}
          filters={filters}
          filterDisplay="menu"
          globalFilterFields={["name", "email", "phone", "abn"]}
          header={header}
          emptyMessage="No accounts found."
          className="p-datatable-sm"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          tableStyle={{ minWidth: "70rem" }}
          stripedRows
        >
          <Column
            field="name"
            header="Name"
            editor={(options) => textEditor(options)}
            sortable
            style={{ width: "15%" }}
          />
          <Column
            field="email"
            header="Email"
            editor={(options) => textEditor(options)}
            style={{ width: "15%" }}
            sortable
          />
          <Column
            field="abn"
            header="ABN"
            editor={(options) => textEditor(options)}
            style={{ width: "10%" }}
            sortable
          />
          <Column
            field="phone"
            header="Phone"
            editor={(options) => textEditor(options)}
            style={{ width: "10%" }}
            sortable
          />
          <Column
            field="mobile"
            header="Mobile"
            editor={(options) => textEditor(options)}
            style={{ width: "10%" }}
            sortable
          />
          <Column
            field="accountType"
            header="Account Type"
            editor={(options) => accountTypeEditor(options)}
            body={accountTypeBodyTemplate}
            style={{ width: "10%" }}
            sortable
          />
          <Column
            field="remainingCredits"
            header="Credits"
            editor={(options) => numberEditor(options)}
            style={{ width: "7%" }}
            sortable
          />
          <Column
            field="membershipId"
            header="Membership"
            editor={(options) => membershipEditor(options)}
            body={membershipBodyTemplate}
            style={{ width: "15%" }}
            sortable
          />
          <Column
            rowEditor
            headerStyle={{ width: "8%", minWidth: "5rem" }}
            bodyStyle={{ textAlign: "center" }}
          />
        </DataTable>
      )}
    </div>
  );
};

export default AccountDataTable;
