"use client";

import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import TodoCreateForm, {
  TodoCreateFormInputValues,
} from "../../../ui-components/TodoCreateForm";
import { Schema } from "aws-amplify/datastore";

import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";
Amplify.configure(outputs);

const TodoPage = () => {
  const client = generateClient<Schema>();
  const [todos, setTodos] = useState<Array<Schema["Todo"]["type"]>>([]);

  const [isLoading, setIsLoading] = useState(false);

  // Fetch todos on component mount
  const fetchTodos = async () => {
    try {
      const response = await client.models.Todo.list();
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = (
    fields: TodoCreateFormInputValues,
  ): TodoCreateFormInputValues => {
    setIsLoading(true);

    // Create todo using the direct API call approach
    client.models.Todo.create({
      name: fields.name,
      content: fields.content,
      account: fields.account,
      user: fields.user,
    })
      .then(({ data, errors }: { data: any; errors: any }) => {
        if (errors) {
          console.error("Errors:", errors);
          return;
        }

        // Update the local state with the new todo
        setTodos((currentTodos) => [...currentTodos, data]);
        setIsLoading(false);
      })
      .catch((error: Error) => {
        console.error("Error creating todo:", error);
        setIsLoading(false);
      });

    return fields;
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await client.models.Todo.delete({ id });
      setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <DefaultLayout>
      <TodoCreateForm onSubmit={handleSubmit} />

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
                onClick={() => handleDeleteTodo(todo.id)}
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
