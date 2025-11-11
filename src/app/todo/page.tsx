"use client";

import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import TodoCreateForm from "./TodoCreateForm";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import TodoDataTable from "./TodoDataTable";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import { useAuth } from "@/hooks/useSupabaseAuth";
// TODO: Replace with Prisma/GraphQL queries
// import { supabase } from "@/lib/supabase/client";

const TodoPage = () => {
  const { user, signOut } = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Todo created successfully");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  // TODO: Replace with Prisma/GraphQL query
  function listTodos() {
    // Placeholder - will be replaced with Prisma/GraphQL
    console.log("TODO: Implement listTodos with Prisma/GraphQL");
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
      // TODO: Replace with Prisma/GraphQL mutation
      console.log("TODO: Implement createTodo with Prisma/GraphQL", formData);
      
      await listTodos();
      setToastMessage("Todo created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Todo: ", error);
      setToastMessage("Error creating Todo");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
          todos={todos}
        />
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default TodoPage;
