"use client";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";

export default function BrokeragePage() {
  const { user, profile, signOut } = useAuth();

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <div className="rounded-sm border border-dashed border-stroke bg-white p-10 text-center shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="text-2xl font-semibold text-black dark:text-white">Brokerage Directory</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Brokerage records will be restored after Azure storage and database migration completes.
        </p>
      </div>
    </DefaultLayout>
  );
}

