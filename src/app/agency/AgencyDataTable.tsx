"use client";
import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";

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
  data: Agency[];
  onEdit?: (agency: Agency) => void;
  onDelete?: (agency: Agency) => void;
}

const AgencyDataTable: React.FC<AgencyDataTableProps> = ({
  data,
  onEdit,
  onDelete,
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
      <div className="flex justify-between">
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText
            value={globalFilterValue}
            onChange={onGlobalFilterChange}
            placeholder="Search"
            className="p-2"
          />
        </span>
      </div>
    );
  };

  const actionBodyTemplate = (rowData: Agency) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          rounded
          outlined
          className="mr-2"
          onClick={() => onEdit && onEdit(rowData)}
        />
        <Button
          icon="pi pi-trash"
          rounded
          outlined
          severity="danger"
          onClick={() => onDelete && onDelete(rowData)}
        />
      </div>
    );
  };

  const header = renderHeader();

  return (
    <div className="card">
      <DataTable
        value={data}
        paginator
        rows={10}
        dataKey="agencyId"
        filters={filters}
        filterDisplay="menu"
        loading={false}
        globalFilterFields={["name", "email", "abn"]}
        header={header}
        emptyMessage="No agencies found."
      >
        <Column field="name" header="Name" sortable />
        <Column field="email" header="Email" sortable />
        <Column field="abn" header="ABN" sortable />
        <Column field="phone" header="Phone" sortable />
        <Column
          field="isBranch"
          header="Branch Office"
          body={(rowData) => (rowData.isBranch ? "Yes" : "No")}
          sortable
        />
        <Column
          body={actionBodyTemplate}
          exportable={false}
          style={{ minWidth: "12rem" }}
        />
      </DataTable>
    </div>
  );
};

export default AgencyDataTable;
