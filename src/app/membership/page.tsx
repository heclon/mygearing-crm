"use client";
import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import MembershipCreateForm, {
  MembershipCreateFormInputValues,
} from "./MembershipCreateForm";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import MembershipDataTable from "./MembershipDataTable";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { createClient } from "@/lib/supabase/client";

const MembershipPage = () => {
  const { user, signOut } = useAuth();
  const [memberships, setMemberships] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  const supabase = createClient();

  function listMemberships() {
    setIsLoading(true);
    supabase
      .from("memberships")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.error("Error fetching memberships:", error);
          setToastMessage("Error loading memberships");
          setToastSeverity(SeverityType.ERROR);
          setShowToast(true);
        } else {
          setMemberships(data || []);
        }
        setIsLoading(false);
      });
  }

  React.useEffect(() => {
    console.log("Membership page mounted, fetching memberships...");
    listMemberships();
  }, []);

  const handleCreateMembership = async (
    formData: MembershipCreateFormInputValues,
  ) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("memberships")
        .insert({
          membership_id: uuidv4(),
          name: formData.name || "INVESTOR",
          price_aud: formData.priceAUD || 0,
          credits: formData.credits || 0,
        })
        .select()
        .single();

      if (error) {
        console.error("Error:", error);
        setToastMessage("Error creating Membership");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
        return;
      }

      await listMemberships();
      setToastMessage("Membership created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Membership: ", error);
      setToastMessage("Error creating Membership");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DefaultLayout user={user} signOut={signOut}>
      <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
        <MembershipCreateForm
          onSubmit={handleCreateMembership}
          isLoading={isLoading}
        />
        {showToast && (
          <Basic
            item={toastMessage}
            severity={toastSeverity}
            summary="Success!"
          />
        )}
        <MembershipDataTable
          setToastMessage={setToastMessage}
          setToastSeverity={setToastSeverity}
          setShowToast={setShowToast}
          memberships={memberships}
        />
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default MembershipPage;
