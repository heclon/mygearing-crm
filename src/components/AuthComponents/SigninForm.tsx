"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "@/hooks/useSupabaseAuth";

interface SignInFormValues {
  email: string;
  password: string;
}

interface FormErrors extends Record<string, string | undefined> {
  submit?: string;
}

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const SigninForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();
  const message = searchParams?.get("message");

  const handleSignIn = async (
    values: SignInFormValues,
    {
      setSubmitting,
      setErrors,
    }: {
      setSubmitting: (isSubmitting: boolean) => void;
      setErrors: (errors: any) => void;
    },
  ) => {
    try {
      const { email, password } = values;

      const { error } = await signIn(email, password);

      if (error) {
        throw error;
      }

      // Redirect to dashboard on successful sign in
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Error during sign in:", error);
      (setErrors as (errors: FormErrors) => void)({
        submit: error.message || "Sign in failed. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {message && (
        <div className="mb-4 rounded-md bg-blue-50 p-3 text-sm text-blue-600 dark:bg-blue-500/20">
          {message}
        </div>
      )}

      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSignIn}
      >
        {({ isSubmitting, errors, touched }) => {
          const formErrors = errors as FormErrors;

          return (
            <Form>
              {/* Email field */}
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

              {/* Password field */}
              <div className="mb-6">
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

              {/* Submit error */}
              {formErrors.submit && (
                <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-500 dark:bg-red-500/20">
                  {formErrors.submit}
                </div>
              )}

              {/* Submit button */}
              <div className="mb-5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90 disabled:opacity-70"
                >
                  {isSubmitting ? "Signing In..." : "Sign In"}
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default SigninForm;
