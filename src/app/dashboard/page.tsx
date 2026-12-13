'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";
import Loader from "@/components/common/Loader";

export default function Dashboard() {
  const router = useRouter();
  const { user, profile, signOut, loading } = useAuth();
  const isAuthenticated = !!user;

  console.log("[Dashboard] Render state:", {
    loading,
    hasUser: isAuthenticated,
  });
  
  useEffect(() => {
    // Wait for auth state to be determined
    if (loading) {
      return;
    }
    
    // Redirect to sign-in if not authenticated
    if (!isAuthenticated) {
      console.log("[Dashboard] ⚠️ Unauthenticated user detected, redirecting to /auth/signin");
      router.replace("/auth/signin");
    }
  }, [isAuthenticated, loading, router]);
  
  // Show loader while checking auth state
  if (loading && !isAuthenticated) {
    return <Loader />;
  }
  
  // Don't render dashboard if user is not authenticated
  // (middleware should handle this, but this is a safety check)
  if (!isAuthenticated) {
    return <Loader />;
  }
  
  // Render dashboard only for authenticated users
  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <h1 className="text-2xl font-semibold text-black dark:text-white">
        Dashboard
      </h1>
    </DefaultLayout>
  );
}

