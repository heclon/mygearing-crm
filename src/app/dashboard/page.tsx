'use client';

import ECommerce from "@/components/Dashboard/E-commerce";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { useAuth } from "@/hooks/useSupabaseAuth";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  
  return (
    <DefaultLayout user={user} signOut={signOut}>
      <ECommerce />
    </DefaultLayout>
  );
}

