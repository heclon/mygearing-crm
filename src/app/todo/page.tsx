"use client";

import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";

import TodoCreateForm from "./TodoCreateForm";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";

console.log("Amplify outputs:", outputs);
Amplify.configure(outputs);
const client = generateClient<Schema>();

const TodoPage = () => {
  const [todos, setTodos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  function listTodos() {
    client.models.Todo.observeQuery().subscribe({
      next: (data: { items: any }) => setTodos([...data.items]),
    });
  }

  const handleCreateTodo = async (formData: {
    name: string;
    content: string;
    account: string;
    user: string;
  }) => {
    setIsLoading(true);
    try {
      const result = await client.models.Todo.create(formData, {
        authMode: "apiKey",
      });

      if (result.errors) {
        console.error("Errors:", result.errors);
        return;
      }

      // await listTodos(); // Updates the todos list
    } catch (error) {
      console.error("Error creating todo:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DefaultLayout>
      <TodoCreateForm onSubmit={handleCreateTodo} />
    </DefaultLayout>
  );
};

export default TodoPage;
