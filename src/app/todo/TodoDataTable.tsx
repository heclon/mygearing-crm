import React from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { SeverityType } from "@/components/Toast/Basic";

const client = generateClient<Schema>();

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
  setToastMessage,
  setToastSeverity,
  setShowToast,
  todos,
}: TodoDataTableProps) {
  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!todos) return;

    let { newData, index } = e;

    try {
      const todoToUpdate = {
        id: newData.id,
        name: newData.name,
        content: newData.content,
        account: newData.account,
        user: newData.user,
      };

      console.log("Updating todo:", todoToUpdate);

      const { data: updatedTodo, errors } =
        await client.models.Todo.update(todoToUpdate);

      if (errors) {
        console.error("Errors updating todo:", errors);
        setToastMessage("Error updating Todo");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(false); // Reset first
        setTimeout(() => setShowToast(true), 0); // Then show
        return;
      }

      console.log("Todo updated successfully:", updatedTodo);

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

  return (
    <div className="card p-fluid mt-4 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">Todos</h3>
      </div>
      <DataTable
        value={todos}
        editMode="row"
        className="w-full"
        dataKey="id"
        stripedRows
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        onRowEditComplete={onRowEditComplete}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="name"
          header="Name"
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        ></Column>
        <Column
          field="content"
          header="Content"
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        ></Column>
        <Column
          field="account"
          header="Account"
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        ></Column>
        <Column
          field="user"
          header="User"
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        ></Column>
        <Column
          rowEditor
          headerStyle={{ width: "10%", minWidth: "8rem" }}
          bodyStyle={{ textAlign: "center" }}
        ></Column>
      </DataTable>
    </div>
  );
}
