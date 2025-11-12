"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import AgencyCreateForm from "./AgencyCreateForm";
import { v4 as uuidv4 } from "uuid";
import AgencyDataTable from "./AgencyDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import { useAuth } from "@/hooks/useSupabaseAuth";
// TODO: Replace with Prisma/GraphQL queries
// import { supabase } from "@/lib/supabase/client";

const AgencyPage = () => {
  const { user, signOut } = useAuth();
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
  // Using a ref to store the subscription
  const subscriptionRef = useRef<any>(null);

  // Memoize the setupAgencySubscription function
  const setupAgencySubscription = useCallback(() => {
    setIsLoading(true);

    // TODO: Replace with Prisma/GraphQL query
    console.log("TODO: Implement listAgencies with Prisma/GraphQL");
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Capture the ref value at the start of the effect
    const subscription = subscriptionRef.current;
    
    // Set up the subscription
    setupAgencySubscription();

    // Clean up the subscription when component unmounts
    return () => {
      if (subscription) {
        console.log("Cleaning up agency subscription");
        subscription.unsubscribe();
      }
    };
  }, [setupAgencySubscription]);

  const handleCreateAgency = async (formData: any) => {
    setIsLoading(true);
    try {
      // TODO: Replace with Prisma/GraphQL mutation
      console.log("TODO: Implement createAgency with Prisma/GraphQL", {
        agencyId: uuidv4(),
        accountId: formData?.accountId || "777",
        name: formData.name || "",
        email: formData.email || "",
        abn: formData.abn || "",
        phone: formData.phone || "",
        logo: formData.logo || "",
        address: formData.address || "",
        isBranch: formData.isBranch || false,
        parentAgencyId: formData.parentAgencyId || "",
      });

      // No need to manually refresh the list - subscription will update automatically
      setToastMessage("Agency created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Agency: ", error);
      setToastMessage("Error creating Agency");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DefaultLayout user={user} signOut={signOut}>
      <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
        {showToast && (
          <Basic
            item={toastMessage}
            severity={toastSeverity}
            summary={
              toastSeverity === SeverityType.SUCCESS
                ? "Success!"
                : "Error"
            }
          />
        )}
        <div className="flex flex-col gap-4">
          <AgencyCreateForm
            onSubmit={handleCreateAgency}
            isLoading={isLoading}
          />
          {isLoading ? (
            <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
              <Loader />
            </div>
          ) : (
            <AgencyDataTable
              agencies={agencies}
              loading={isLoading}
              setToastMessage={setToastMessage}
              setToastSeverity={setToastSeverity}
              setShowToast={setShowToast}
            />
          )}
        </div>
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default AgencyPage;
