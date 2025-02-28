"use client";

import React, { useRef, useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import TodoCreateForm from "./TodoCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import TodoDataTable from "./TodoDataTable";
import Basic, { SeverityType } from "@/components/Toast/Basic";
Amplify.configure(outputs);

const client = generateClient<Schema>();

const TodoPage = () => {
  const [todos, setTodos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Todo created successfully");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
  function listTodos() {
    client.models.Todo.observeQuery().subscribe({
      next: (data: { items: any }) => setTodos([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Todo page mounted, fetching todos...");
    listTodos();
  }, []);

  const handleCreateTodo = async (formData: {
    name: string;
    content: string;
    account: string;
    user: string;
  }) => {
    setIsLoading(true);
    try {
      const result = await client.models.Todo.create(formData);

      if (result.errors) {
        console.error("Errors:", result.errors);
        setToastMessage("Error creating Todo");
        setShowToast(true);
        return;
      }

      await listTodos();
      setToastMessage("Todo created successfully!");
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Todo: ", error);
      setToastMessage("Error creating Todo");
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  // ... existing code ...
  return (
    <>
      <Authenticator className="auth-wrapper">
        {({ signOut, user }) => (
          <DefaultLayout user={user} signOut={signOut}>
            <TodoCreateForm onSubmit={handleCreateTodo} />

            <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
              {showToast && (
                <Basic
                  item={toastMessage}
                  severity={toastSeverity}
                  summary="Success!"
                />
              )}
              <TodoDataTable
                setToastMessage={setToastMessage}
                setToastSeverity={setToastSeverity}
                setShowToast={setShowToast}
                todos={todos} // Add this prop
              />
            </PrimeReactProvider>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default TodoPage;
