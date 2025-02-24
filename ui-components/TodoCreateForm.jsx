import React, { useState } from "react";

const validateField = (fieldName, value) => {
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

const TodoForm = () => {
  const [formValues, setFormValues] = useState({
    name: "",
    content: "",
    account: "",
    user: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(formValues).forEach((key) => {
      newErrors[key] = validateField(key, formValues[key]);
    });
    setErrors(newErrors);
    if (Object.values(newErrors).every((error) => error === "")) {
      console.log("Form submitted", formValues);
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Todo Registration Form
        </h3>
      </div>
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
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors.name ? "border-danger" : "border-stroke"}`}
            />
            {errors.name && (
              <span className="text-sm text-danger">{errors.name}</span>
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
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors.content ? "border-danger" : "border-stroke"}`}
            ></textarea>
            {errors.content && (
              <span className="text-sm text-danger">{errors.content}</span>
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
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors.account ? "border-danger" : "border-stroke"}`}
            />
            {errors.account && (
              <span className="text-sm text-danger">{errors.account}</span>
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
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${errors.user ? "border-danger" : "border-stroke"}`}
            />
            {errors.user && (
              <span className="text-sm text-danger">{errors.user}</span>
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
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
