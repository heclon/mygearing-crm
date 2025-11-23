"use client";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";

export default function GearingReportPage() {
  const { user, profile, signOut } = useAuth();

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <div className="rounded-sm border border-dashed border-stroke bg-white p-10 text-center shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="text-2xl font-semibold text-black dark:text-white">Gearing Reports</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Automated gearing reports will return once Azure OpenAI capabilities are wired into the backend.
        </p>
      </div>
    </DefaultLayout>
  );
}

