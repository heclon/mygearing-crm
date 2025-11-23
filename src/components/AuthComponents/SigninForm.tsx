"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { useAuth } from "@/hooks/useAuth";

const SigninForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, loading } = useAuth();
  const message = searchParams?.get("message");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignIn = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      await signIn();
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

      <button
        type="button"
        onClick={handleSignIn}
        disabled={isSubmitting || loading}
        className="w-full rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90 disabled:opacity-70"
      >
        {isSubmitting || loading ? "Redirecting..." : "Continue with Azure"}
      </button>
    </div>
  );
};

export default SigninForm;
