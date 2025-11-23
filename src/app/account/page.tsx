"use client";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";

export default function AccountPage() {
  const { user, profile, signOut } = useAuth();

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <div className="rounded-sm border border-dashed border-stroke bg-white p-10 text-center shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="text-2xl font-semibold text-black dark:text-white">Account Administration</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Account management screens will be restored once Azure Key Vault and PostgreSQL are fully integrated.
        </p>
      </div>
    </DefaultLayout>
  );
}

