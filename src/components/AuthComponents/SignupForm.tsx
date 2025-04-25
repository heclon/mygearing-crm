"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { signUp } from "aws-amplify/auth";
// Removed generateClient and Schema imports as they are no longer needed here
// import { generateClient } from "aws-amplify/api";
// import { Schema } from "../../../amplify/data/resource";
// Removed uuid import
// import { v4 as uuidv4 } from "uuid";

// ... (interface definitions remain the same) ...
interface SignUpFormValues {
  name: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors extends Record<string, string | undefined> {
  submit?: string;
}

// ... (validationSchema remains the same) ...
const validationSchema = Yup.object().shape({
  name: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  mobile: Yup.string()
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .min(10, "Phone number must be at least 10 digits")
    .required("Phone number is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const SignupForm = () => {
  const router = useRouter();
  // Removed client initialization
  // const client = generateClient<Schema>();

  // Removed createUserRecord function
  /*
  const createUserRecord = async (userData: {
    userId: string;
    email: string;
    name: string;
    lastName: string;
    mobile: string;
  }) => {
    // ... implementation removed ...
  };
  */

  const handleSignUp = async (
    values: SignUpFormValues,
    {
      setSubmitting,
      setErrors,
    }: {
      setSubmitting: (isSubmitting: boolean) => void;
      setErrors: (errors: any) => void;
    },
  ) => {
    try {
      const { name, lastName, email, mobile, password } = values;

      // Sign up with Cognito
      const { isSignUpComplete, nextStep } = await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email,
            name, // Pass name attribute
            family_name: lastName, // Pass family_name attribute
            phone_number: mobile.startsWith("+") ? mobile : `+61${mobile}`, // Pass phone_number attribute
          },
          autoSignIn: true,
        },
      });

      console.log("Sign up response:", { isSignUpComplete, nextStep });

      if (!isSignUpComplete && nextStep.signUpStep === "CONFIRM_SIGN_UP") {
        // Redirect to verification page
        router.push(`/auth/verify?email=${encodeURIComponent(email)}`);
      } else if (isSignUpComplete) {
        // If signup is complete without verification (e.g., admin created), maybe redirect differently
        router.push("/dashboard"); // Or wherever appropriate
      }

      // Removed call to createUserRecord
      /*
      await createUserRecord({
        userId: uuidv4(),
        name,
        lastName,
        email,
        mobile,
      });
      */
    } catch (error: any) {
      console.error("Error during sign up:", error);
      (setErrors as (errors: FormErrors) => void)({
        submit: error.message || "Sign up failed. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // ... (Formik JSX remains the same) ...
  return (
    <Formik
      initialValues={{
        name: "",
        lastName: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
      }}
      validationSchema={validationSchema}
      onSubmit={handleSignUp}
    >
      {({ isSubmitting, errors, touched }) => {
        const formErrors = errors as FormErrors;

        return (
          <Form>
            {/* ... name field ... */}
            <div className="mb-4">
              <label className="mb-2.5 block font-medium text-black dark:text-white">
                First Name
              </label>
              <div className="relative">
                <Field
                  type="text"
                  name="name"
                  placeholder="Enter your first name"
                  className={`w-full rounded-lg border ${
                    errors.name && touched.name
                      ? "border-danger"
                      : "border-stroke"
                  } bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary`}
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="mt-1 text-sm text-danger"
                />
              </div>
            </div>
            {/* ... lastName field ... */}
            <div className="mb-4">
              <label className="mb-2.5 block font-medium text-black dark:text-white">
                Last Name
              </label>
              <div className="relative">
                <Field
                  type="text"
                  name="lastName"
                  placeholder="Enter your last name"
                  className={`w-full rounded-lg border ${
                    errors.lastName && touched.lastName
                      ? "border-danger"
                      : "border-stroke"
                  } bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary`}
                />
                <ErrorMessage
                  name="lastName"
                  component="div"
                  className="mt-1 text-sm text-danger"
                />
              </div>
            </div>
            {/* ... email field ... */}
            <div className="mb-4">
              <label className="mb-2.5 block font-medium text-black dark:text-white">
                Email
              </label>
              <div className="relative">
                <Field
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className={`w-full rounded-lg border ${
                    errors.email && touched.email
                      ? "border-danger"
                      : "border-stroke"
                  } bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary`}
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="mt-1 text-sm text-danger"
                />
              </div>
            </div>
            {/* ... mobile field ... */}
            <div className="mb-4">
              <label className="mb-2.5 block font-medium text-black dark:text-white">
                Mobile Number
              </label>
              <div className="relative">
                <Field
                  type="text"
                  name="mobile"
                  placeholder="Enter your mobile number"
                  className={`w-full rounded-lg border ${
                    errors.mobile && touched.mobile
                      ? "border-danger"
                      : "border-stroke"
                  } bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary`}
                />
                <ErrorMessage
                  name="mobile"
                  component="div"
                  className="mt-1 text-sm text-danger"
                />
              </div>
            </div>
            {/* ... password field ... */}
            <div className="mb-4">
              <label className="mb-2.5 block font-medium text-black dark:text-white">
                Password
              </label>
              <div className="relative">
                <Field
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  className={`w-full rounded-lg border ${
                    errors.password && touched.password
                      ? "border-danger"
                      : "border-stroke"
                  } bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary`}
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="mt-1 text-sm text-danger"
                />
              </div>
            </div>
            {/* ... confirmPassword field ... */}
            <div className="mb-6">
              <label className="mb-2.5 block font-medium text-black dark:text-white">
                Confirm Password
              </label>
              <div className="relative">
                <Field
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  className={`w-full rounded-lg border ${
                    errors.confirmPassword && touched.confirmPassword
                      ? "border-danger"
                      : "border-stroke"
                  } bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary`}
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="mt-1 text-sm text-danger"
                />
              </div>
            </div>
            {/* ... submit error and button ... */}
            {formErrors.submit && (
              <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-500 dark:bg-red-500/20">
                {formErrors.submit}
              </div>
            )}

            <div className="mb-5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90 disabled:opacity-70"
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default SignupForm;
