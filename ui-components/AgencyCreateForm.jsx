"use client";
import * as React from "react";
import { generateClient } from "aws-amplify/api";
import { createAgency } from "./graphql/mutations";
import { fetchByPath, getOverrideProps, validateField } from "./utils";

const client = generateClient();

export default function AgencyCreateForm(props) {
  const {
    clearOnSuccess = true,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;

  const initialValues = {
    agencyId: "",
    name: "",
    email: "",
    abn: "",
    phone: "",
    logo: "",
    address: "",
    isBranch: false,
    parentAgencyId: "",
  };

  const [formValues, setFormValues] = React.useState(initialValues);
  const [errors, setErrors] = React.useState({});

  const resetStateValues = () => {
    setFormValues(initialValues);
    setErrors({});
  };

  const validations = {
    agencyId: [{ type: "Required" }],
    name: [{ type: "Required" }],
    email: [{ type: "Required" }],
    abn: [{ type: "Required" }],
    phone: [{ type: "Required" }],
    logo: [],
    address: [],
    isBranch: [],
    parentAgencyId: [],
  };

  const runValidationTasks = async (fieldName, value) => {
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    if (onChange) {
      const modelFields = {
        ...formValues,
        [name]: fieldValue,
      };
      const result = onChange(modelFields);
      setFormValues((prev) => ({
        ...prev,
        [name]: result?.[name] ?? fieldValue,
      }));
    } else {
      setFormValues((prev) => ({
        ...prev,
        [name]: fieldValue,
      }));
    }

    if (errors[name]?.hasError) {
      runValidationTasks(name, fieldValue);
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Create New Agency
        </h3>
      </div>

      <form
        className="p-6.5"
        onSubmit={async (event) => {
          event.preventDefault();
          let modelFields = formValues;

          const validationResponses = await Promise.all(
            Object.keys(validations).reduce((promises, fieldName) => {
              promises.push(
                runValidationTasks(fieldName, modelFields[fieldName]),
              );
              return promises;
            }, []),
          );

          if (validationResponses.some((r) => r.hasError)) {
            return;
          }

          if (onSubmit) {
            modelFields = onSubmit(modelFields);
          }

          try {
            Object.entries(modelFields).forEach(([key, value]) => {
              if (typeof value === "string" && value === "") {
                modelFields[key] = null;
              }
            });

            await client.graphql({
              query: createAgency.replaceAll("__typename", ""),
              variables: {
                input: {
                  ...modelFields,
                },
              },
            });

            if (onSuccess) {
              onSuccess(modelFields);
            }
            if (clearOnSuccess) {
              resetStateValues();
            }
          } catch (err) {
            if (onError) {
              const messages = err.errors.map((e) => e.message).join("\n");
              onError(modelFields, messages);
            }
          }
        }}
        {...getOverrideProps(overrides, "AgencyCreateForm")}
        {...rest}
      >
        <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Agency ID
            </label>
            <input
              type="text"
              name="agencyId"
              value={formValues.agencyId}
              onChange={handleChange}
              onBlur={() => runValidationTasks("agencyId", formValues.agencyId)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.agencyId?.hasError ? "border-danger" : "border-stroke"
              }`}
            />
            {errors.agencyId?.hasError && (
              <span className="text-sm text-danger">
                {errors.agencyId?.errorMessage}
              </span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formValues.name}
              onChange={handleChange}
              onBlur={() => runValidationTasks("name", formValues.name)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.name?.hasError ? "border-danger" : "border-stroke"
              }`}
            />
            {errors.name?.hasError && (
              <span className="text-sm text-danger">
                {errors.name?.errorMessage}
              </span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              onBlur={() => runValidationTasks("email", formValues.email)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.email?.hasError ? "border-danger" : "border-stroke"
              }`}
            />
            {errors.email?.hasError && (
              <span className="text-sm text-danger">
                {errors.email?.errorMessage}
              </span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              ABN
            </label>
            <input
              type="text"
              name="abn"
              value={formValues.abn}
              onChange={handleChange}
              onBlur={() => runValidationTasks("abn", formValues.abn)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.abn?.hasError ? "border-danger" : "border-stroke"
              }`}
            />
            {errors.abn?.hasError && (
              <span className="text-sm text-danger">
                {errors.abn?.errorMessage}
              </span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formValues.phone}
              onChange={handleChange}
              onBlur={() => runValidationTasks("phone", formValues.phone)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.phone?.hasError ? "border-danger" : "border-stroke"
              }`}
            />
            {errors.phone?.hasError && (
              <span className="text-sm text-danger">
                {errors.phone?.errorMessage}
              </span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Logo URL
            </label>
            <input
              type="text"
              name="logo"
              value={formValues.logo}
              onChange={handleChange}
              onBlur={() => runValidationTasks("logo", formValues.logo)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.logo?.hasError ? "border-danger" : "border-stroke"
              }`}
            />
            {errors.logo?.hasError && (
              <span className="text-sm text-danger">
                {errors.logo?.errorMessage}
              </span>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Address
            </label>
            <textarea
              name="address"
              value={formValues.address}
              onChange={handleChange}
              onBlur={() => runValidationTasks("address", formValues.address)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.address?.hasError ? "border-danger" : "border-stroke"
              }`}
              rows="4"
            />
            {errors.address?.hasError && (
              <span className="text-sm text-danger">
                {errors.address?.errorMessage}
              </span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Parent Agency ID
            </label>
            <input
              type="text"
              name="parentAgencyId"
              value={formValues.parentAgencyId}
              onChange={handleChange}
              onBlur={() =>
                runValidationTasks("parentAgencyId", formValues.parentAgencyId)
              }
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.parentAgencyId?.hasError
                  ? "border-danger"
                  : "border-stroke"
              }`}
            />
            {errors.parentAgencyId?.hasError && (
              <span className="text-sm text-danger">
                {errors.parentAgencyId?.errorMessage}
              </span>
            )}
          </div>

          <div className="flex items-center">
            <label className="flex cursor-pointer select-none items-center">
              <div className="relative">
                <input
                  type="checkbox"
                  name="isBranch"
                  checked={formValues.isBranch}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div
                  className={`box mr-4 flex h-5 w-5 items-center justify-center rounded border ${
                    formValues.isBranch
                      ? "border-primary bg-primary"
                      : "border-stroke"
                  }`}
                >
                  <span
                    className={`text-white ${formValues.isBranch ? "opacity-100" : "opacity-0"}`}
                  >
                    ✓
                  </span>
                </div>
              </div>
              Is Branch
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-4.5">
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              resetStateValues();
            }}
            className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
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
