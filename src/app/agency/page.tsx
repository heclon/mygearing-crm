"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import AgencyCreateForm from "./AgencyCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import AgencyDataTable from "./AgencyDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const AgencyPage = () => {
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

    // First, perform an initial fetch to get data quickly
    client.models.Agency.list().then(({ data, errors }) => {
      if (errors) {
        console.error("Error fetching initial agencies:", errors);
      } else if (data) {
        setAgencies(data);
        setIsLoading(false);
      }
    });

    // Then set up a subscription for real-time updates
    const subscription = client.models.Agency.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setAgencies([...data.items]);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error in agency subscription:", error);
        setIsLoading(false);
        setToastMessage("Failed to load agencies. Please try again.");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
      },
    });

    // Store the subscription in the ref
    subscriptionRef.current = subscription;

    // Return the subscription for cleanup
    return subscription;
  }, []);

  useEffect(() => {
    // Set up the subscription
    setupAgencySubscription();

    // Clean up the subscription when component unmounts
    return () => {
      if (subscriptionRef.current) {
        console.log("Cleaning up agency subscription");
        subscriptionRef.current.unsubscribe();
      }
    };
  }, [setupAgencySubscription]);

  const handleCreateAgency = async (formData: any) => {
    setIsLoading(true);
    try {
      const agencyData = {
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
      };

      console.log("Data being sent to API:", agencyData);

      const result = await client.models.Agency.create(agencyData);

      if (result.errors) {
        console.error("Errors:", result.errors);
        setToastMessage("Error creating Agency");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
        return;
      }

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
    <>
      <Authenticator className="auth-wrapper">
        {({ signOut, user }) => (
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
        )}
      </Authenticator>
    </>
  );
};

export default AgencyPage;
