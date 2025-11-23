"use client";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";

export default function AgentPage() {
  const { user, profile, signOut } = useAuth();

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <div className="rounded-sm border border-dashed border-stroke bg-white p-10 text-center shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="text-2xl font-semibold text-black dark:text-white">Agent Directory</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Agent management is transitioning to Azure Database for PostgreSQL. Existing records are being synchronized
          and will surface here once the import jobs finish.
        </p>
      </div>
    </DefaultLayout>
  );
}

