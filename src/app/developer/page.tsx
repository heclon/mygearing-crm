"use client";
import React, { useState, useRef, useEffect } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import DeveloperCreateForm from "./DeveloperCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import DeveloperDataTable from "./DeveloperDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const DeveloperPage = () => {
  const [developers, setDevelopers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toastRef = useRef<Toast>(null);
  const [subscription, setSubscription] = useState<any>(null);
  const userRef = useRef<any>(null);

  // Function to show toast messages
  const showToast = (
    severity: SeverityType,
    summary: string,
    detail: string,
  ) => {
    if (toastRef.current) {
      toastRef.current.show({
        severity: severity.toLowerCase() as
          | "success"
          | "info"
          | "warn"
          | "error",
        summary: summary,
        detail: detail,
        life: 3000,
        closable: true,
      });
    }
  };

  // Effect to load data once when component mounts
  useEffect(() => {
    console.log("Developer page mounted, fetching data...");

    // Set up subscriptions for developers
    const developerSubscription =
      client.models.Developer.observeQuery().subscribe({
        next: (data: { items: any }) => {
          setDevelopers([...data.items]);
          setIsLoading(false);
        },
        error: (error) => {
          console.error("Error fetching developers:", error);
          setIsLoading(false);
          showToast(
            SeverityType.ERROR,
            "Error",
            "Failed to load developers. Please try again.",
          );
        },
      });

    setSubscription(developerSubscription);

    // Cleanup subscriptions on unmount
    return () => {
      if (developerSubscription) {
        developerSubscription.unsubscribe();
      }
    };
  }, []); // Empty dependency array means this runs once on mount

  const handleCreateDeveloper = async (formData: any) => {
    setIsLoading(true);
    try {
      console.log("Creating developer with data:", formData);

      const result = await client.models.Developer.create({
        developerId: uuidv4(),
        name: formData.name,
        description: formData.description || null,
        phone: formData.phone,
        email: formData.email,
        website: formData.website || null,
        active: formData.active ?? true,
      });

      if (result.errors) {
        console.error("API Errors:", result.errors);
        const errorMessage = result.errors.map((e) => e.message).join(", ");
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Developer: ${errorMessage}`,
        );
        return;
      }

      // Show success toast
      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Developer created successfully!",
      );

      // Reset form if needed
    } catch (error) {
      console.error("Exception when creating Developer:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Developer: ${errorMessage}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Authenticator>
        {({ signOut, user }) => {
          // Store user in ref instead of state to avoid rerenders
          userRef.current = user;

          return (
            <DefaultLayout user={user} signOut={signOut}>
              <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
                <Breadcrumb pageName="Developer Management" />

                <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
                  <Toast ref={toastRef} position="bottom-right" />

                  <div className="flex flex-col gap-4">
                    <DeveloperCreateForm
                      onSubmit={handleCreateDeveloper}
                      isLoading={isLoading}
                    />

                    {/* Fixed container to prevent white band */}
                    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                      {isLoading ? (
                        <div className="flex h-80 items-center justify-center p-10">
                          <Loader />
                        </div>
                      ) : (
                        <DeveloperDataTable
                          developers={developers}
                          loading={false}
                          showToast={showToast}
                        />
                      )}
                    </div>
                  </div>
                </PrimeReactProvider>
              </div>
            </DefaultLayout>
          );
        }}
      </Authenticator>
    </>
  );
};

export default DeveloperPage;
