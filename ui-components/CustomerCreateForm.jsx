"use client";
import * as React from "react";
import { generateClient } from "aws-amplify/api";
import { createCustomer } from "./graphql/mutations";
import { fetchByPath, getOverrideProps, validateField } from "./utils";

const client = generateClient();

export default function CustomerCreateForm(props) {
  const [customerId, setCustomerId] = React.useState("");
  const [fullName, setFullName] = React.useState("");
  const [abn, setAbn] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [errors, setErrors] = React.useState({});
  const [hasSubmitted, setHasSubmitted] = React.useState(false);

  const resetStateValues = () => {
    setCustomerId("");
    setFullName("");
    setAbn("");
    setPhone("");
    setMobile("");
    setEmail("");
    setErrors({});
    setHasSubmitted(false);
  };

  const validations = {
    customerId: [
      { type: "Required" },
      { type: "Custom", validation: (value) => value.length >= 3 }
    ],
    email: [
      { type: "Required" },
      { type: "Email" }
    ]
  };

  const runValidationTasks = async (fieldName, value) => {
    let validationResponse = validateField(value, validations[fieldName]);
    const customError = {
      hasError: validationResponse.hasError,
      errorMessage: validationResponse.errorMessage
    };

    setErrors(prev => ({ ...prev, [fieldName]: customError }));
    return validationResponse;
  };

  const onChange = (modelFields) => {
    const validationResponses = Promise.all(
      Object.keys(modelFields).map(fieldName => {
        if (validations[fieldName]) {
          return runValidationTasks(fieldName, modelFields[fieldName]);
        }
        return Promise.resolve({ hasError: false });
      })
    );
    return validationResponses;
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Create Customer
        </h3>
      </div>
      <form
        className="flex flex-col gap-5.5 p-6.5"
        onSubmit={async (event) => {
          event.preventDefault();
          setHasSubmitted(true);
          
          const modelFields = {
            customerId,
            fullName,
            abn,
            phone,
            mobile,
            email
          };
          
          const validationResponses = await onChange(modelFields);
          if (validationResponses.some(r => r.hasError)) {
            return;
          }
          
          try {
            await client.graphql({
              query: createCustomer,
              variables: {
                input: modelFields
              }
            });
            
            resetStateValues();
          } catch (error) {
            console.error("Error creating customer:", error);
          }
        }}
      >
        <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Customer ID *
            </label>
            <input
              type="text"
              placeholder="Enter customer ID"
              value={customerId}
              onChange={(e) => {
                let { value } = e.target;
                if (onChange) {
                  const modelFields = {
                    customerId: value,
                    fullName,
                    abn,
                    phone,
                    mobile,
                    email,
                  };
                  onChange(modelFields);
                }
                if (errors.customerId?.hasError) {
                  runValidationTasks("customerId", value);
                }
                setCustomerId(value);
              }}
              onBlur={() => runValidationTasks("customerId", customerId)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary
                ${errors.customerId?.hasError ? 'border-danger' : 'border-stroke'}`}
            />
            {errors.customerId?.hasError && (
              <span className="text-sm text-danger">
                {errors.customerId.errorMessage}
              </span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              ABN
            </label>
            <input
              type="text"
              placeholder="Enter ABN"
              value={abn}
              onChange={(e) => setAbn(e.target.value)}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Phone
            </label>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Mobile
            </label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Email *
            </label>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => {
                let { value } = e.target;
                if (onChange) {
                  const modelFields = {
                    customerId,
                    fullName,
                    abn,
                    phone,
                    mobile,
                    email: value,
                  };
                  onChange(modelFields);
                }
                if (errors.email?.hasError) {
                  runValidationTasks("email", value);
                }
                setEmail(value);
              }}
              onBlur={() => runValidationTasks("email", email)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary
                ${errors.email?.hasError ? 'border-danger' : 'border-stroke'}`}
            />
            {errors.email?.hasError && (
              <span className="text-sm text-danger">
                {errors.email.errorMessage}
              </span>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-4.5">
          <button
            onClick={resetStateValues}
            className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
            type="button"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={Object.values(errors).some((e) => e?.hasError)}
            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}