"use client";
import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { SeverityType } from "@/components/Toast/Basic";

interface MembershipDataTableProps {
  memberships: any[];
  setToastMessage: (message: string) => void;
  setToastSeverity: (severity: SeverityType) => void;
  setShowToast: (show: boolean) => void;
}

const MembershipDataTable: React.FC<MembershipDataTableProps> = ({
  memberships,
  setToastMessage,
  setToastSeverity,
  setShowToast,
}) => {
  return (
    <div className="card p-fluid mt-4 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">Memberships</h3>
      </div>
      <DataTable
        value={memberships}
        dataKey="membershipId"
        className="w-full"
        stripedRows
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column field="membershipId" header="ID" sortable></Column>
        <Column field="name" header="Type" sortable></Column>
        <Column
          field="priceAUD"
          header="Price (AUD)"
          sortable
          body={(rowData) => `$${rowData.priceAUD?.toFixed(2)}`}
        ></Column>
        <Column field="credits" header="Credits" sortable></Column>
      </DataTable>
    </div>
  );
};

export default MembershipDataTable;
