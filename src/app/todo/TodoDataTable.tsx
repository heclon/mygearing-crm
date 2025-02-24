import React, { useEffect, useState } from "react";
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
}

export default function TodoDataTable({
  setToastMessage,
  setToastSeverity,
  setShowToast,
}: TodoDataTableProps) {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const { data, errors } = await client.models.Todo.list();
      if (errors) {
        console.error("Error fetching todos:", errors);
        return;
      }
      setTodos(data as Todo[]);
    } catch (error) {
      console.error("Error loading todos:", error);
    }
  };

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!todos) return;

    let _todos = [...todos];
    let { newData, index } = e;

    try {
      console.log("Row edit complete event:", e);
      console.log("New data to update:", newData);

      // Ensure we have the ID and required fields
      if (!newData.id) {
        console.error("Missing ID for todo update");

        return;
      }

      // Prepare the todo data for update with explicit typing
      const todoToUpdate = {
        id: newData.id,
        name: newData.name,
        content: newData.content,
        account: newData.account,
        user: newData.user,
      };

      console.log("Sending update request with data:", todoToUpdate);

      const { data: updatedTodo, errors } = await client.models.Todo.update({
        id: todoToUpdate.id,
        name: todoToUpdate.name,
        content: todoToUpdate.content,
        account: todoToUpdate.account,
        user: todoToUpdate.user,
      });

      if (errors) {
        console.error("Errors updating todo:", errors);
        setToastMessage("Error updating Todo");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
        return;
      }

      console.log("Update response from server:", updatedTodo);

      // Only update local state if DB update was successful
      if (updatedTodo) {
        _todos[index] = updatedTodo as Todo;
        setTodos(_todos);
        setToastMessage("Todo updated successfully!");
        setToastSeverity(SeverityType.SUCCESS);
        setShowToast(true);
        console.log("Local state updated with:", updatedTodo);
      }
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      setToastMessage("Error updating Todo");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
      await loadTodos(); // Reload the original data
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
        dataKey="id"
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
        {/* <Column
          field="createdAt"
          header="Created At"
          style={{ width: "20%" }}
        ></Column>
        <Column
          field="updatedAt"
          header="Updated At"
          style={{ width: "20%" }}
        ></Column> */}
        <Column
          rowEditor
          headerStyle={{ width: "10%", minWidth: "8rem" }}
          bodyStyle={{ textAlign: "center" }}
        ></Column>
      </DataTable>
    </div>
  );
}
