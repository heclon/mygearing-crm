"use client";

import React, { useCallback, useEffect, useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import TodoCreateForm from "./TodoCreateForm";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import TodoDataTable from "./TodoDataTable";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import { useAuth } from "@/hooks/useAuth";
import { backendClient, BackendTodo } from "@/lib/api/client";

const TodoPage = () => {
  const { user, profile, signOut, accessToken } = useAuth();
  const [todos, setTodos] = useState<BackendTodo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Todo created successfully");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  const listTodos = useCallback(async () => {
    if (!accessToken) {
      return;
    }
    setIsLoading(true);
    try {
      const data = await backendClient.getTodos(accessToken);
      setTodos(data);
    } catch (error) {
      console.error("Error loading todos:", error);
      setToastMessage("Failed to load todos from backend");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, setToastMessage, setToastSeverity]);

  useEffect(() => {
    void listTodos();
  }, [listTodos]);

  const handleCreateTodo = async (formData: {
    name: string;
    content: string;
    account: string;
    user: string;
  }) => {
    console.log("Create todo placeholder invoked", formData);
    setToastMessage("Todo creation will be available after Azure migration.");
    setToastSeverity(SeverityType.INFO);
    setShowToast(true);
    await listTodos();
  };

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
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
          todos={todos}
        />
        {isLoading && <p className="mt-4 text-center text-sm text-gray-500">Loading todos from Azure backend…</p>}
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default TodoPage;
