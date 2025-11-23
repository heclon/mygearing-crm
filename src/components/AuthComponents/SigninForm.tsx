"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useAuth } from "@/hooks/useAuth";

const SigninForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();
  const message = searchParams?.get("message");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const { error: signInError } = await signIn(email, password);
      if (signInError) {
        setError(signInError.message ?? "Unable to sign in.");
        return;
      }
      router.push("/dashboard");
    } catch (err) {
      const detail = err instanceof Error ? err.message : "Unable to sign in.";
      setError(detail);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {message && (
        <div className="mb-4 rounded-md bg-blue-50 p-3 text-sm text-blue-600 dark:bg-blue-500/20">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-500 dark:bg-red-500/20">
          {error}
        </div>
      )}

      <form className="space-y-5" onSubmit={handleSignIn}>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-stroke bg-transparent p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-primary dark:border-strokedark dark:text-white dark:placeholder:text-gray-500"
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-stroke bg-transparent p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-primary dark:border-strokedark dark:text-white dark:placeholder:text-gray-500"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90 disabled:opacity-70"
        >
          {isSubmitting ? "Signing in..." : "Continue"}
        </button>
      </form>
    </div>
  );
};

export default SigninForm;
