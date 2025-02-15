"use client";

import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";

import TodoCreateForm, { TodoCreateFormInputValues } from "./TodoCreateForm";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";

console.log("Amplify outputs:", outputs);
Amplify.configure(outputs);
const client = generateClient<Schema>();

const TodoPage = () => {
  const [todos, setTodos] = useState<any[]>([]);
  const [formData, setFormData] = useState<TodoCreateFormInputValues>({});

  function listTodos() {
    client.models.Todo.observeQuery().subscribe({
      next: (data) => setTodos([...data.items]),
    });
  }

  React.useEffect(() => {
    listTodos();
  }, []);

  // const handleCreateTodo = async () => {
  //   console.log("Creating todo with data:", formData);
  //   try {
  //     // Log the client to verify it's properly initialized
  //     console.log("API Client:", client);

  //     const result = await client.models.Todo.create({
  //       name: formData.name as string,
  //       content: formData.content as string,
  //       account: formData.account as string,
  //       user: formData.user as string,
  //     });

  //     console.log("Create todo result:", result);

  //     if (result.errors) {
  //       console.error("Errors:", result.errors);
  //       return;
  //     }

  //     listTodos();
  //     setFormData({});
  //   } catch (error) {
  //     console.error("Error creating todo:", error);
  //   }
  // };

  return (
    <DefaultLayout>
      <TodoCreateForm
        onChange={(fields) => {
          console.log("Form fields updated:", fields);
          setFormData(fields);
          return fields;
        }}
      />

      {/* <button
        onClick={handleCreateTodo}
        className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        Create Todo
      </button> */}

      {/* Rest of your component... */}
    </DefaultLayout>
  );
};

export default TodoPage;
