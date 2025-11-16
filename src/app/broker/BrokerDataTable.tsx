"use client";
import React, { useState, useEffect } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { SeverityType } from "@/components/Toast/Basic";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";
import { Dropdown } from "primereact/dropdown";
import { createClient } from "@/lib/supabase/client";

interface Broker {
  brokerId: string;
  name: string;
  abn?: string;
  phone?: string;
  mobile?: string;
  email?: string;
  brokerageId?: string;
}

interface BrokerDataTableProps {
  brokers: Broker[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

interface BrokerageOption {
  value: string;
  label: string;
}

const BrokerDataTable: React.FC<BrokerDataTableProps> = ({
  brokers,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phone: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");
  const [brokerages, setBrokerages] = useState<BrokerageOption[]>([]);
  const [loadingBrokerages, setLoadingBrokerages] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    const fetchBrokerages = async () => {
      setLoadingBrokerages(true);
      try {
        const { data, error } = await supabase.from("brokerages").select("*");
        if (error) {
          console.error("Error fetching brokerages:", error);
          return;
        }

        const formattedBrokerages = (data || []).map((brokerage) => ({
          value: brokerage.brokerage_id,
          label: brokerage.name ? brokerage.name : "Unknown Brokerage",
        }));

        setBrokerages(formattedBrokerages);
      } catch (error) {
        console.error("Error fetching brokerages:", error);
      } finally {
        setLoadingBrokerages(false);
      }
    };

    fetchBrokerages();
  }, [supabase]);

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!brokers) return;

    let { newData } = e;

    try {
      const brokerToUpdate = {
        broker_id: newData.brokerId,
        name: newData.name,
        abn: newData.abn,
        phone: newData.phone,
        mobile: newData.mobile,
        email: newData.email,
        brokerage_id: newData.brokerageId,
      };

      console.log("Updating Broker:", brokerToUpdate);

      const { data: updatedBroker, error } = await supabase
        .from("brokers")
        .update({
          name: brokerToUpdate.name,
          abn: brokerToUpdate.abn,
          phone: brokerToUpdate.phone,
          mobile: brokerToUpdate.mobile,
          email: brokerToUpdate.email,
          brokerage_id: brokerToUpdate.brokerage_id,
        })
        .eq("broker_id", brokerToUpdate.broker_id)
        .select()
        .single();

      if (error) {
        console.error("Error in onRowEditComplete:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to update broker information.",
        );
        return;
      }

      console.log("Broker updated successfully:", updatedBroker);

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Broker updated successfully!",
      );
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      showToast(
        SeverityType.ERROR,
        "Error",
        "An unexpected error occurred while updating the broker.",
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

  const brokerageEditor = (options: ColumnEditorOptions) => {
    const brokerageId = options.rowData ? options.rowData.brokerageId : "";
    return (
      <Dropdown
        value={brokerageId}
        options={brokerages}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select a Brokerage"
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

  const brokerageBodyTemplate = (rowData: Broker) => {
    const brokerage = brokerages.find((b) => b.value === rowData.brokerageId);
    return brokerage ? brokerage.label : "Unknown Brokerage";
  };

  const header = renderHeader();

  return (
    <div className="card rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Brokers
        </h3>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <DataTable
          value={brokers}
          editMode="row"
          dataKey="brokerId"
          onRowEditComplete={onRowEditComplete}
          filters={filters}
          filterDisplay="menu"
          globalFilterFields={["name", "email", "phone", "mobile"]}
          header={header}
          emptyMessage="No brokers found."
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
            style={{ width: "15%" }}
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
            field="mobile"
            header="Mobile"
            editor={(options) => textEditor(options)}
            style={{ width: "10%" }}
            sortable
          />
          <Column
            field="brokerageId"
            header="Brokerage"
            editor={(options) => brokerageEditor(options)}
            body={brokerageBodyTemplate}
            style={{ width: "20%" }}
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

export default BrokerDataTable;
