import React, { useState } from "react";
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import outputs from "../../../amplify_outputs.json";
import Loader from "@/components/common/Loader";

console.log("Amplify outputs:", outputs);
Amplify.configure(outputs);
const client = generateClient<Schema>();

export declare type TodoCreateFormInputValues = {
  name?: string;
  content?: string;
  account?: string;
  user?: string;
};

const validateField = (fieldName: string, value: string) => {
  switch (fieldName) {
    case "name":
      return value.trim() === "" ? "Name is required" : "";
    case "content":
      return value.trim() === "" ? "Content is required" : "";
    case "account":
      return value.trim() === "" ? "Account is required" : "";
    case "user":
      return value.trim() === "" ? "User is required" : "";
    default:
      return "";
  }
};

const TodoCreateForm = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [todos, setTodos] = useState<any[]>([]);
  const [formData, setFormData] = useState<TodoCreateFormInputValues>({});
  const [formValues, setFormValues] = useState({
    name: "",
    content: "",
    account: "",
    user: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  function listTodos() {
    client.models.Todo.observeQuery().subscribe({
      next: (data: { items: any }) => setTodos([...data.items]),
    });
  }

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setLoading(true);
    try {
      const newErrors: { [key: string]: string } = {};
      Object.keys(formValues).forEach((key) => {
        newErrors[key] = validateField(
          key,
          formValues[key as keyof typeof formValues],
        );
      });
      setErrors(newErrors);
      if (Object.values(newErrors).every((error) => error === "")) {
        console.log("Form submitted", formValues);
      }
      console.log("API Client:", client);
      const result = await client.models.Todo.create({
        name: formValues.name,
        content: formValues.content,
        account: formValues.account,
        user: formValues.user,
      });

      console.log("Create todo result:", result);

      if (result.errors) {
        console.error("Errors:", result.errors);
        return;
      }

      listTodos();
      setFormValues({ name: "", content: "", account: "", user: "" });
      setLoading(false);
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  // const handleCreateTodo = async () => {
  //   console.log("Creating todo with data:", formData);
  //   try {
  //     // Log the client to verify it's properly initialized
  //     console.log("API Client:", client);
  //     const result = await client.models.Todo.create({
  //       name: formValues.name,
  //       content: formValues.content,
  //       account: formValues.account,
  //       user: formValues.user,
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
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Todo Registration Form
        </h3>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <form className="flex flex-col gap-5.5 p-6.5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formValues.name}
                onChange={handleChange}
                className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors && "name" in errors ? "border-danger" : "border-stroke"}`}
              />
              {errors && "name" in errors && (
                <span className="text-sm text-danger">
                  {errors.name as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Content
              </label>
              <textarea
                name="content"
                value={formValues.content}
                onChange={handleChange}
                className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors && "content" in errors ? "border-danger" : "border-stroke"}`}
              ></textarea>
              {errors && "content" in errors && (
                <span className="text-sm text-danger">
                  {errors.content as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Account
              </label>
              <input
                type="text"
                name="account"
                value={formValues.account}
                onChange={handleChange}
                className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors && "account" in errors ? "border-danger" : "border-stroke"}`}
              />
              {errors && "account" in errors && (
                <span className="text-sm text-danger">
                  {errors.account as string}
                </span>
              )}
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                User
              </label>
              <input
                type="text"
                name="user"
                value={formValues.user}
                onChange={handleChange}
                className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors && "user" in errors ? "border-danger" : "border-stroke"}`}
              />
              {errors && "user" in errors && (
                <span className="text-sm text-danger">
                  {errors.user as string}
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-4.5">
            <button
              type="button"
              onClick={() =>
                setFormValues({ name: "", content: "", account: "", user: "" })
              }
              className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
            >
              Clear
            </button>
            <button
              type="submit"
              className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
            >
              Save
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TodoCreateForm;
