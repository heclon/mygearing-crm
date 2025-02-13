"use client";

import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import { type Schema } from "../../../amplify/data/resource";
import TodoCreateForm from "../../../ui-components/TodoCreateForm";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";

Amplify.configure(outputs);
const client = generateClient<Schema>();

const TodoPage = () => {
  const [todos, setTodos] = useState<any[]>([]);

  // Fetch todos on mount
  React.useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const { data } = await client.models.Todo.list();
      setTodos(data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  return (
    <DefaultLayout>
      <TodoCreateForm
        // Handle form submission
        onSubmit={async (fields) => {
          try {
            const { data: newTodo, errors } = await client.models.Todo.create({
              name: fields.name,
              content: fields.content,
              account: fields.account,
              user: fields.user,
            });

            if (errors) {
              console.error("Errors:", errors);
              return fields;
            }

            // Refresh the todo list
            fetchTodos();
            return {}; // Reset form on success
          } catch (error) {
            console.error("Error creating todo:", error);
            return fields;
          }
        }}
        // Handle successful submission
        onSuccess={() => {
          console.log("Todo created successfully");
        }}
        // Handle submission errors
        onError={(error) => {
          console.error("Error creating todo:", error);
        }}
      />

      <div className="mt-8">
        <ul className="space-y-4">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between rounded bg-white p-4 shadow"
            >
              <div>
                <h3 className="font-bold">{todo.name}</h3>
                <p>{todo.content}</p>
                <small>User: {todo.user}</small>
              </div>
              <button
                onClick={async () => {
                  try {
                    await client.models.Todo.delete({ id: todo.id });
                    setTodos(todos.filter((t) => t.id !== todo.id));
                  } catch (error) {
                    console.error("Error deleting todo:", error);
                  }
                }}
                className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </DefaultLayout>
  );
};

export default TodoPage;
