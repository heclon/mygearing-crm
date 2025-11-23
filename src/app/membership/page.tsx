"use client";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useAuth";

export default function MembershipPage() {
  const { user, profile, signOut } = useAuth();

  return (
    <DefaultLayout user={user} profile={profile} signOut={signOut}>
      <div className="rounded-sm border border-dashed border-stroke bg-white p-10 text-center shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="text-2xl font-semibold text-black dark:text-white">Membership Plans</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Membership billing is being re-implemented for Azure. Existing plans will appear once migration is complete.
        </p>
      </div>
    </DefaultLayout>
  );
}

