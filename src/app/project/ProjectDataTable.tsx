"use client";
import React, { useState, useEffect } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { SeverityType } from "@/components/Toast/Basic";
import { IconField } from "primereact/iconfield";
import { InputNumber } from "primereact/inputnumber";
import { InputIcon } from "primereact/inputicon";
import Loader from "@/components/common/Loader";
import { Dropdown } from "primereact/dropdown";

const client = generateClient<Schema>();

interface Project {
  projectId: string;
  name: string;
  address?: string;
}

interface AccountDataTableProps {
  projects: Project[];
  loading: boolean;
  showToast: (severity: SeverityType, summary: string, detail: string) => void;
}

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
  const [developers, setDevelopers] = useState([]);
  const [loadingDevelopers, setLoadingDevelopers] = useState(true);

  useEffect(() => {
    const fetchDevelopers = async () => {
      setLoadingDevelopers(true);
      try {
        const { data, errors } = await client.models.Developer.list();
        if (errors) {
          console.error("Error fetching developers:", errors);
          return;
        }

        const formattedDevelopers = data.map((dev) => ({
          value: dev.developerId,
          label: dev.name,
        }));

        setDevelopers(formattedDevelopers);
      } catch (error) {
        console.error("Error fetching developers:", error);
      } finally {
        setLoadingDevelopers(false);
      }
    };

    fetchDevelopers();
  }, []);

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!projects) return;

    let { newData } = e;

    try {
      const projectToUpdate = {
        projectId: newData.projectId,
        name: newData.name,
        address: newData.accountType,
      };

      console.log("Updating Project:", projectToUpdate);

      const { data: updatedProject, errors } =
        await client.models.Project.update(projectToUpdate);

      if (errors) {
        console.error("Error in onRowEditComplete:", errors);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to update account information.",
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
          onChange={(e) => options.editorCallback!(e.value)}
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

  const developerEditor = (options) => {
    const developerId = options.rowData ? options.rowData.developerId : "";
    return (
      <Dropdown
        value={developerId}
        options={developers}
        onChange={(e) => options.editorCallback(e.value)}
        style={{ width: "100%" }}
        placeholder="Select a Developer"
      />
    );
  };

  const statusEditor = (options) => {
    return (
      <Dropdown
        value={options.rowData.status}
        options={statusOptions}
        onChange={(e) => options.editorCallback(e.value)}
        style={{ width: "100%" }}
        placeholder="Select a Status"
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
      body: (rowData) =>
        developerOptions.find((option) => option.value === rowData.developerId)
          ?.label || "No Developer",
    },
    {
      field: "status",
      header: "Status",
      editor: statusEditor,
      body: (rowData) =>
        statusOptions.find((option) => option.value === rowData.status)
          ?.label || "No Status",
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
            />
            <Column
              field="address"
              header="address"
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
