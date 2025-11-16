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

interface Agent {
  agentId: string;
  fullName: string;
  phone?: string;
  mobile?: string;
  email?: string;
  agencyId?: string;
}

interface AgentDataTableProps {
  agents: Agent[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

interface AgencyOption {
  value: string;
  label: string;
}

const AgentDataTable: React.FC<AgentDataTableProps> = ({
  agents,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    fullName: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phone: { value: null, matchMode: FilterMatchMode.CONTAINS },
    mobile: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");
  const [agencies, setAgencies] = useState<AgencyOption[]>([]);
  const [loadingAgencies, setLoadingAgencies] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    const fetchAgencies = async () => {
      setLoadingAgencies(true);
      try {
        const { data, error } = await supabase.from("agencies").select("*");
        if (error) {
          console.error("Error fetching agencies:", error);
          return;
        }

        const formattedAgencies = (data || []).map((agency) => ({
          value: agency.agency_id,
          label: agency.name ? agency.name : "Unknown Agency",
        }));

        setAgencies(formattedAgencies);
      } catch (error) {
        console.error("Error fetching agencies:", error);
      } finally {
        setLoadingAgencies(false);
      }
    };

    fetchAgencies();
  }, [supabase]);

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!agents) return;

    let { newData } = e;

    try {
      const agentToUpdate = {
        agent_id: newData.agentId,
        full_name: newData.fullName,
        phone: newData.phone,
        mobile: newData.mobile,
        email: newData.email,
        agency_id: newData.agencyId,
      };

      console.log("Updating Agent:", agentToUpdate);

      const { data: updatedAgent, error } = await supabase
        .from("agents")
        .update({
          full_name: agentToUpdate.full_name,
          phone: agentToUpdate.phone,
          mobile: agentToUpdate.mobile,
          email: agentToUpdate.email,
          agency_id: agentToUpdate.agency_id,
        })
        .eq("agent_id", agentToUpdate.agent_id)
        .select()
        .single();

      if (error) {
        console.error("Error in onRowEditComplete:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to update agent information.",
        );
        return;
      }

      console.log("Agent updated successfully:", updatedAgent);

      showToast(SeverityType.SUCCESS, "Success", "Agent updated successfully!");
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      showToast(
        SeverityType.ERROR,
        "Error",
        "An unexpected error occurred while updating the agent.",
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

  const agencyEditor = (options: ColumnEditorOptions) => {
    const agencyId = options.rowData ? options.rowData.agencyId : "";
    return (
      <Dropdown
        value={agencyId}
        options={agencies}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select an Agency"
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

  const agencyBodyTemplate = (rowData: Agent) => {
    const agency = agencies.find((a) => a.value === rowData.agencyId);
    return agency ? agency.label : "Unknown Agency";
  };

  const header = renderHeader();

  return (
    <div className="card rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Agents
        </h3>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <DataTable
          value={agents}
          editMode="row"
          dataKey="agentId"
          onRowEditComplete={onRowEditComplete}
          filters={filters}
          filterDisplay="menu"
          globalFilterFields={["fullName", "email", "phone", "mobile"]}
          header={header}
          emptyMessage="No agents found."
          className="p-datatable-sm"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          tableStyle={{ minWidth: "70rem" }}
          stripedRows
        >
          <Column
            field="fullName"
            header="Full Name"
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
          {/* <Column
            field="phone"
            header="Phone"
            editor={(options) => textEditor(options)}
            style={{ width: "12%" }}
            sortable
          /> */}
          <Column
            field="mobile"
            header="Mobile"
            editor={(options) => textEditor(options)}
            style={{ width: "12%" }}
            sortable
          />
          <Column
            field="agencyId"
            header="Agency"
            editor={(options) => agencyEditor(options)}
            body={agencyBodyTemplate}
            style={{ width: "15%" }}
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

export default AgentDataTable;
