"use client";

import React, { useEffect, useState, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";

import TodoCreateForm, {
  TodoCreateFormInputValues,
} from "../../../ui-components/TodoCreateForm";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";
import { Schema } from "aws-amplify/datastore";

Amplify.configure(outputs);

const TodoPage = () => {
  const client = generateClient<Schema>();
  const [todos, setTodos] = useState<Array<Schema["Todo"]["type"]>>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Wrap fetchTodos in useCallback to memoize it
  function listTodos() {
    client.models.Todo.observeQuery().subscribe({
      next: (data) => setTodos([...data.items]),
    });
  }

  // Now include fetchTodos in the dependency array
  useEffect(() => {
    listTodos();
  }, []);

  // Rest of your code remains the same...
  const handleSubmit = (
    fields: TodoCreateFormInputValues,
  ): TodoCreateFormInputValues => {
    console.log("Creating todo with:", fields);

    client.models.Todo.create({
      name: fields.name,
      content: fields.content,
      account: fields.account,
      user: fields.user,
    })
      .then(
        ({
          data: newTodo,
          errors,
        }: {
          data: { id: string; name: string; content: string; user: string };
          errors?: any[];
        }) => {
          if (errors) {
            console.error("Errors:", errors);
            return;
          }
          console.log("Created todo:", newTodo);
          setTodos((prev) => [...prev, newTodo]);
          fetchTodos();
        },
      )
      .catch((error: Error) => {
        console.error("Error creating todo:", error);
      });

    return fields;
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await client.models.Todo.delete({ id });
      setTodos(todos.filter((todo) => todo.id !== id));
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
