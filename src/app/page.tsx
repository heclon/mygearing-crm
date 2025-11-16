'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useSupabaseAuth";
import Loader from "@/components/common/Loader";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Redirect authenticated users to dashboard
        router.replace("/dashboard");
      } else {
        // Redirect unauthenticated users to signin
        router.replace("/auth/signin");
      }
    }
  }, [user, loading, router]);

  // Show loader while checking auth state
  return <Loader />;
}
