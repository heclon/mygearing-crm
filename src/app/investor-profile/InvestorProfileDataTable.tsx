"use client";
import React from "react";
import { DataTable } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { SeverityType } from "@/components/Toast/Basic";
import { InputText } from "primereact/inputtext";

interface InvestorProfileDataTableProps {
  users: any[];
  setToastMessage: (message: string) => void;
  setToastSeverity: (severity: SeverityType) => void;
  setShowToast: (show: boolean) => void;
}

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

const InvestorProfileDataTable: React.FC<InvestorProfileDataTableProps> = ({
  users,
  setToastMessage,
  setToastSeverity,
  setShowToast,
}) => {
  return (
    <div className="card p-fluid mt-4 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Investor Profiles
        </h3>
      </div>
      <DataTable
        value={users}
        dataKey="userId"
        className="w-full"
        stripedRows
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="name"
          header="First Name"
          sortable
          editor={(options) => textEditor(options)}
        ></Column>
        <Column
          field="lastName"
          header="Last Name"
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
          field="role"
          header="Role"
          sortable
          editor={(options) => textEditor(options)}
        ></Column>
        <Column
          field="account.name"
          header="Account Name"
          sortable
          editor={(options) => textEditor(options)}
        ></Column>
        <Column
          rowEditor
          headerStyle={{ width: "10%", minWidth: "8rem" }}
          bodyStyle={{ textAlign: "center" }}
        ></Column>
      </DataTable>
    </div>
  );
};

export default InvestorProfileDataTable;
