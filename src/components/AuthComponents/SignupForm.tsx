"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/hooks/useAuth";

const SignupForm = () => {
  const router = useRouter();
  const { signUp } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignUp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);
    
    try {
      // Validate password match first
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        setIsSubmitting(false);
        return;
      }

      console.log("[SignupForm] Starting signup for:", email);
      const { data, error: signUpError } = await signUp(email, password, {
        name: firstName,
        lastName,
      });
      
      console.log("[SignupForm] Signup completed, data:", { hasSession: !!data?.session, hasUser: !!data?.user, error: signUpError });

      if (signUpError) {
        setError(signUpError.message ?? "Unable to create your account.");
        setIsSubmitting(false);
        return;
      }

      // If we got a session, redirect to dashboard immediately
      if (data?.session) {
        console.log("[SignupForm] Session exists, redirecting to dashboard");
        router.push("/dashboard");
        return;
      }

      // No session means email confirmation is required
      console.log("[SignupForm] No session, email confirmation required");
      setSuccessMessage("Check your inbox to verify your email before signing in.");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      router.push("/auth/signin?message=Account created. Please verify your email.");
    } catch (err) {
      console.error("[SignupForm] Unexpected error:", err);
      const detail =
        err instanceof Error ? err.message : "Unable to complete your registration right now.";
      setError(detail);
      setIsSubmitting(false);
    } finally {
      // Only reset if we didn't already reset in error cases
      if (error === null) {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="space-y-4">
      {successMessage && (
        <div className="rounded-md bg-green-50 p-3 text-sm text-green-600 dark:bg-green-500/10">
          {successMessage}
        </div>
      )}
      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-500 dark:bg-red-500/20">
          {error}
        </div>
      )}

      <form className="space-y-5" onSubmit={handleSignUp}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200" htmlFor="first-name">
              First name
            </label>
            <input
              id="first-name"
              type="text"
              autoComplete="given-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              className="w-full rounded-lg border border-stroke bg-transparent p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-primary dark:border-strokedark dark:text-white dark:placeholder:text-gray-500"
              placeholder="Ada"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200" htmlFor="last-name">
              Last name
            </label>
            <input
              id="last-name"
              type="text"
              autoComplete="family-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              className="w-full rounded-lg border border-stroke bg-transparent p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-primary dark:border-strokedark dark:text-white dark:placeholder:text-gray-500"
              placeholder="Lovelace"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200" htmlFor="signup-email">
            Email address
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-stroke bg-transparent p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-primary dark:border-strokedark dark:text-white dark:placeholder:text-gray-500"
            placeholder="you@example.com"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200" htmlFor="signup-password">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-stroke bg-transparent p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-primary dark:border-strokedark dark:text-white dark:placeholder:text-gray-500"
              placeholder="Create a secure password"
            />
          </div>
          <div className="space-y-2">
            <label
              className="block text-sm font-medium text-gray-700 dark:text-gray-200"
              htmlFor="signup-confirm-password"
            >
              Confirm password
            </label>
            <input
              id="signup-confirm-password"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full rounded-lg border border-stroke bg-transparent p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-primary dark:border-strokedark dark:text-white dark:placeholder:text-gray-500"
              placeholder="Re-enter your password"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90 disabled:opacity-70"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>
    </div>
  );
};

export default SignupForm;

