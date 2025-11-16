"use client";
import React, { useState, useEffect } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { SeverityType } from "@/components/Toast/Basic";
import { IconField } from "primereact/iconfield";
import { InputNumber } from "primereact/inputnumber";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";
import { Dropdown } from "primereact/dropdown";
import { createClient } from "@/lib/supabase/client";

interface Project {
  projectId: string;
  name: string;
  address?: string;
  developerId?: string;
  status?: string;
}

interface AccountDataTableProps {
  projects: Project[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

interface DeveloperOption {
  value: string;
  label: string;
}

interface StatusOption {
  value: string;
  label: string;
}

const statusOptions: StatusOption[] = [
  { value: "PLANNING", label: "Planning" },
  { value: "UNDER_CONSTRUCTION", label: "Under Construction" },
  { value: "COMPLETED", label: "Completed" },
];

const developerOptions: DeveloperOption[] = []; // Assuming developers is correctly formatted

const AccountDataTable: React.FC<AccountDataTableProps> = ({
  projects,
  loading,
  showToast,
}) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    address: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");
  const [developers, setDevelopers] = useState<DeveloperOption[]>([]);
  const [loadingDevelopers, setLoadingDevelopers] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    const fetchDevelopers = async () => {
      setLoadingDevelopers(true);
      try {
        const { data, error } = await supabase.from("developers").select("*");
        if (error) {
          console.error("Error fetching developers:", error);
          return;
        }

        const formattedDevelopers = (data || []).map((dev) => ({
          value: dev.developer_id,
          label: dev.name ? dev.name : "Unknown Developer",
        }));

        setDevelopers(formattedDevelopers);
      } catch (error) {
        console.error("Error fetching developers:", error);
      } finally {
        setLoadingDevelopers(false);
      }
    };

    fetchDevelopers();
  }, [supabase]);

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!projects) return;

    let { newData } = e;

    try {
      const projectToUpdate = {
        project_id: newData.projectId,
        name: newData.name,
        address: newData.address,
      };

      console.log("Updating Project:", projectToUpdate);

      const { data: updatedProject, error } = await supabase
        .from("projects")
        .update({
          name: projectToUpdate.name,
          address: projectToUpdate.address,
        })
        .eq("project_id", projectToUpdate.project_id)
        .select()
        .single();

      if (error) {
        console.error("Error in onRowEditComplete:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to update project information.",
        );
        return;
      }

      console.log("Project updated successfully:", updatedProject);

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Project updated successfully!",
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

  const accountTypeEditor = (options: ColumnEditorOptions) => {
    const accountTypeOptions = [
      { label: "Individual", value: "INDIVIDUAL" },
      { label: "Company", value: "COMPANY" },
      { label: "Trust", value: "TRUST" },
      { label: "SMSF", value: "SMSF" },
    ];

    return (
      <div className="flex justify-center">
        <Dropdown
          value={options.value}
          options={accountTypeOptions}
          onChange={(e) => {
            if (options.editorCallback) {
              options.editorCallback(e.value);
            }
          }}
          placeholder="Select Type"
          className="w-1/2"
        />
      </div>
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

  const numberEditor = (options: ColumnEditorOptions, field: string) => {
    return (
      <InputNumber
        value={options.rowData[field]}
        onValueChange={(e) => {
          const intValue = Math.round(e.value ?? 0);
          options.editorCallback?.(intValue);
        }}
        mode="decimal"
        useGrouping={false}
        minFractionDigits={0}
        maxFractionDigits={0}
      />
    );
  };

  const developerEditor = (options: ColumnEditorOptions) => {
    const developerId = options.rowData ? options.rowData.developerId : "";
    return (
      <Dropdown
        value={developerId}
        options={developers}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select a Developer"
        showClear
      />
    );
  };

  const statusEditor = (options: ColumnEditorOptions) => {
    const status = options.rowData ? options.rowData.status : "";
    return (
      <Dropdown
        value={status}
        options={statusOptions}
        onChange={(e) => {
          if (options.editorCallback) {
            options.editorCallback(e.value);
          }
        }}
        style={{ width: "100%" }}
        placeholder="Select a Status"
        showClear
      />
    );
  };

  const columns = [
    {
      field: "name",
      header: "Project Name",
    },
    {
      field: "address",
      header: "Address",
    },
    {
      field: "developerId",
      header: "Developer",
      editor: developerEditor,
      body: (rowData: Project) => {
        if (!rowData.developerId) return "No Developer";
        const dev = developers.find((d) => d.value === rowData.developerId);
        return dev ? dev.label : "Unknown Developer";
      },
      sortable: true,
    },
    {
      field: "status",
      header: "Status",
      editor: statusEditor,
      body: (rowData: Project) => {
        if (!rowData.status) return "No Status";
        const status = statusOptions.find((s) => s.value === rowData.status);
        return status ? status.label : rowData.status;
      },
      sortable: true,
    },
  ];

  const header = renderHeader();

  return (
    <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 pt-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <div className="mb-6 flex items-center justify-between">
        <h4 className="text-xl font-semibold text-black dark:text-white">
          Projects
        </h4>
      </div>

      <div className="p-4">
        {loading ? (
          <div className="flex h-80 items-center justify-center">
            <Loader />
          </div>
        ) : (
          <DataTable
            value={projects}
            dataKey="projectId"
            filters={filters}
            globalFilterFields={["name", "email", "phone", "type", "abn"]}
            emptyMessage="No projects found."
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
            />
            <Column
              field="address"
              header="Address"
              sortable
              editor={(options) => textEditor(options)}
            />
            <Column
              field="developerId"
              header="Developer"
              body={developerEditor}
              sortable
            />
            <Column
              field="status"
              header="Status"
              sortable
              editor={(options) => statusEditor(options)}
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

export default AccountDataTable;
