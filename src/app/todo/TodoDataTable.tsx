import React, { useState } from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { SeverityType } from "@/components/Toast/Basic";
import { FilterMatchMode } from "primereact/api";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
// TODO: Replace with Prisma/GraphQL mutations
// import { supabase } from "@/lib/supabase/client";

interface Todo {
  id: string;
  name: string;
  content: string;
  account: string;
  user: string;
  createdAt: string;
  updatedAt: string;
}

interface TodoDataTableProps {
  setToastMessage: (message: string) => void;
  setToastSeverity: (severity: SeverityType) => void;
  setShowToast: (show: boolean) => void;
  todos: Todo[];
}

export default function TodoDataTable({
  todos,
  setToastMessage,
  setToastSeverity,
  setShowToast,
}: TodoDataTableProps) {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    content: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    account: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    user: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState("");

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!todos) return;

    let { newData } = e;

    try {
      // TODO: Replace with Prisma/GraphQL mutation
      console.log("TODO: Implement updateTodo with Prisma/GraphQL", newData);

      // Reset toast state first
      setShowToast(false);
      setToastMessage("");

      // Then set new toast values in next tick
      setTimeout(() => {
        setToastMessage("Todo updated successfully!");
        setToastSeverity(SeverityType.SUCCESS);
        setShowToast(true);
      }, 100);
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      setShowToast(false);
      setToastMessage("");
      setTimeout(() => {
        setToastMessage("Error updating Todo");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
      }, 100);
    }
  };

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

  const onGlobalFilterChange = (e: { target: { value: any } }) => {
    const value = e.target.value;
    let _filters = { ...filters };

    _filters["global"].value = value;

    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  const renderHeader = () => {
    return (
      <div className="justify-content-end flex">
        <IconField iconPosition="left">
          <InputIcon className="pi pi-search" />
          <InputText
            value={globalFilterValue}
            onChange={onGlobalFilterChange}
            placeholder="Keyword Search"
          />
        </IconField>
      </div>
    );
  };

  const header = renderHeader();

  return (
    <div className="card p-fluid mt-4 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          Todos
        </h3>
      </div>
      <DataTable
        value={todos}
        dataKey="id"
        editMode="row"
        filters={filters}
        globalFilterFields={["name", "content", "account", "user"]}
        emptyMessage="No todos found."
        filterDisplay="row"
        header={header}
        removableSort
        stripedRows
        className="w-full"
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        onRowEditComplete={onRowEditComplete}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="name"
          header="Name"
          sortable
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        />
        <Column
          field="content"
          header="Content"
          sortable
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        />
        <Column
          field="account"
          header="Account"
          sortable
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        />
        <Column
          field="user"
          header="User"
          sortable
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        />
        <Column
          rowEditor
          headerStyle={{ width: "10%", minWidth: "8rem" }}
          bodyStyle={{ textAlign: "center" }}
        />
      </DataTable>
    </div>
  );
}
