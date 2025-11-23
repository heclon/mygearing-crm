"use client";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";

export default function AgencyPage() {
  const { user, profile, signOut } = useAuth();

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <div className="rounded-sm border border-dashed border-stroke bg-white p-10 text-center shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="text-2xl font-semibold text-black dark:text-white">Agency Workspace</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Agency management will return once Azure Database migration is complete.
        </p>
      </div>
    </DefaultLayout>
  );
}

