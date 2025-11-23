"use client";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";

export default function LenderPage() {
  const { user, profile, signOut } = useAuth();

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <div className="rounded-sm border border-dashed border-stroke bg-white p-10 text-center shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="text-2xl font-semibold text-black dark:text-white">Lender Management</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Lender integrations are being rebuilt for Azure Container Apps. Check back soon.
        </p>
      </div>
    </DefaultLayout>
  );
}

