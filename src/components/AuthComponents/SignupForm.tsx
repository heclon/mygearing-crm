"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { supabase } from "@/lib/supabase/client";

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
  const { signUp, signIn } = useAuth();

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
    console.log("[Signup] START - handleSignUp called");
    try {
      const { name, lastName, email, mobile, password } = values;
      console.log("[Signup] Step 1: Extracted form values", { email, name, lastName });

      console.log("[Signup] Step 2: Calling signUp...");
      const { data, error } = await signUp(email, password, {
        name,
        lastName,
        mobile: mobile.startsWith("+") ? mobile : `+61${mobile}`,
      });
      console.log("[Signup] Step 3: signUp completed", { data, error });

      if (error) {
        console.error("[Signup] Step 4: Error detected, throwing", error);
        throw error;
      }

      console.log("[Signup] Step 5: No error, checking session...");
      let activeSession = data?.session ?? null;
      console.log("[Signup] Step 6: Session from signUp:", activeSession ? "EXISTS" : "NULL");

      if (!activeSession) {
        console.log("[Signup] Step 7: Fetching current session...");
        const { data: sessionData, error: sessionError } =
          await supabase.auth.getSession();
        console.log("[Signup] Step 8: getSession result:", { sessionData, sessionError });
        if (sessionError) {
          console.error("[Signup] getSession error", sessionError);
        }
        activeSession = sessionData?.session ?? null;
        console.log("[Signup] Step 9: Session after fetch:", activeSession ? "EXISTS" : "NULL");
      }

      if (!activeSession) {
        console.log("[Signup] Step 10: Still no session, calling signIn...");
        const { error: signInError } = await signIn(email, password);
        console.log("[Signup] Step 11: signIn completed", { signInError });
        if (signInError) {
          console.error("[Signup] signIn fallback error", signInError);
          throw signInError;
        }
        console.log("[Signup] Step 12: Fetching session after signIn...");
        const { data: sessionData } = await supabase.auth.getSession();
        activeSession = sessionData?.session ?? null;
        console.log("[Signup] Step 13: Final session:", activeSession ? "EXISTS" : "NULL");
      }

      if (!activeSession) {
        console.error("[Signup] Step 14: FATAL - No session after all attempts");
        throw new Error("Failed to establish session after signup.");
      }

      // CRITICAL: Wait a brief moment for cookies to be set before redirecting
      // This ensures the middleware can read the session cookies
      console.log("[Signup] Step 15: Session confirmed, waiting for cookie sync...");
      await new Promise((resolve) => setTimeout(resolve, 100));
      
      console.log("[Signup] Step 16: SUCCESS - Redirecting to dashboard");
      // Keep button disabled during redirect - don't reset submitting state
      // The component will unmount on redirect anyway
      // Use window.location.assign for immediate, reliable redirect
      // This ensures cookies are sent with the request
      window.location.href = "/dashboard";
      
      console.log("[Signup] Step 17: Redirect initiated");
      // Don't return here - let the redirect happen while button stays disabled
      return;
    } catch (error: any) {
      console.error("[Signup] CATCH BLOCK - Error caught", error);
      const errorMessage =
        error?.message || error?.error_description || "Sign up failed. Please try again.";
      console.log("[Signup] Setting error message:", errorMessage);
      (setErrors as (errors: FormErrors) => void)({
        submit: errorMessage,
      });
      // Only reset submitting state on error so user can retry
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
