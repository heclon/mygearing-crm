"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAuth } from "@/hooks/useAuth";

const SignupForm = () => {
  const router = useRouter();
  const { signIn, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignUp = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      await signIn();
      router.push("/dashboard");
    } catch (err) {
      const detail = err instanceof Error ? err.message : "Unable to continue with Azure B2C.";
      setError(detail);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        We use Azure Entra ID B2C for secure onboarding. Click below to create your account and continue.
      </p>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-500 dark:bg-red-500/20">
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={handleSignUp}
        disabled={isSubmitting || loading}
        className="w-full rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90 disabled:opacity-70"
      >
        {isSubmitting || loading ? "Redirecting..." : "Continue with Azure"}
      </button>
    </div>
  );
};

export default SignupForm;

