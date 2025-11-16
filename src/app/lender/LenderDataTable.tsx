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

interface Lender {
  lenderId: string;
  name: string;
  abn?: string;
  email?: string;
  phone?: string;
  address?: string;
  account?: string;
}

interface LenderDataTableProps {
  lenders: Lender[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

const LenderDataTable: React.FC<LenderDataTableProps> = ({
  lenders,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phone: { value: null, matchMode: FilterMatchMode.CONTAINS },
    address: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const supabase = createClient();

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!lenders) return;

    let { newData } = e;

    try {
      const lenderToUpdate = {
        lender_id: newData.lenderId,
        name: newData.name,
        abn: newData.abn,
        email: newData.email,
        phone: newData.phone,
        address: newData.address,
        account: newData.account,
      };

      console.log("Updating Lender:", lenderToUpdate);

      const { data: updatedLender, error } = await supabase
        .from("lenders")
        .update({
          name: lenderToUpdate.name,
          abn: lenderToUpdate.abn,
          email: lenderToUpdate.email,
          phone: lenderToUpdate.phone,
          address: lenderToUpdate.address,
          account: lenderToUpdate.account,
        })
        .eq("lender_id", lenderToUpdate.lender_id)
        .select()
        .single();

      if (error) {
        console.error("Error in onRowEditComplete:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to update lender information.",
        );
        return;
      }

      console.log("Lender updated successfully:", updatedLender);

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Lender updated successfully!",
      );
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      showToast(
        SeverityType.ERROR,
        "Error",
        "An unexpected error occurred while updating the lender.",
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
    <div className="card rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Lenders
        </h3>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <DataTable
          value={lenders}
          editMode="row"
          dataKey="lenderId"
          onRowEditComplete={onRowEditComplete}
          filters={filters}
          filterDisplay="menu"
          globalFilterFields={["name", "email", "phone", "address", "abn"]}
          header={header}
          emptyMessage="No lenders found."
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
            field="abn"
            header="ABN"
            editor={(options) => textEditor(options)}
            style={{ width: "10%" }}
            sortable
          />
          <Column
            field="email"
            header="Email"
            editor={(options) => textEditor(options)}
            style={{ width: "15%" }}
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
            field="account"
            header="Account"
            editor={(options) => textEditor(options)}
            style={{ width: "15%" }}
            sortable
          />
          <Column
            field="address"
            header="Address"
            editor={(options) => textEditor(options)}
            style={{ width: "25%" }}
            sortable
          />
          <Column
            rowEditor
            headerStyle={{ width: "10%", minWidth: "8rem" }}
            bodyStyle={{ textAlign: "center" }}
          />
        </DataTable>
      )}
    </div>
  );
};

export default LenderDataTable;
