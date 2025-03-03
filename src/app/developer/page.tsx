"use client";
import React, { useState, useRef, useEffect } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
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

Amplify.configure(outputs);

const client = generateClient<Schema>();

const DeveloperPage = () => {
  const [developers, setDevelopers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const toastRef = useRef<Toast>(null);
  const [subscription, setSubscription] = useState<any>(null);

  function listDevelopers() {
    // Clean up previous subscription if exists
    if (subscription) {
      subscription.unsubscribe();
    }

    const newSubscription = client.models.Developer.observeQuery().subscribe({
      next: (data: { items: any }) => setDevelopers([...data.items]),
    });

    setSubscription(newSubscription);
  }

  useEffect(() => {
    console.log("Developer page mounted, fetching developers...");
    listDevelopers();

    // Cleanup subscription on unmount
    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  // Function to show toast using the ref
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
      });
    }
  };

  const handleCreateDeveloper = async (formData: any) => {
    setIsLoading(true);
    try {
      const result = await client.models.Developer.create({
        developerId: uuidv4(),
        name: formData.name,
        account: formData.account || null,
        email: formData.email || null,
        phone: formData.phone || null,
      });

      if (result.errors) {
        console.error("Errors:", result.errors);
        showToast(SeverityType.ERROR, "Error", "Error creating Developer");
        return;
      }

      // Use a direct call instead of the subscription to avoid double updates
      await client.models.Developer.list().then((data) => {
        setDevelopers(data.data);
      });

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Developer created successfully!",
      );
    } catch (error) {
      console.error("Error creating Developer: ", error);
      showToast(SeverityType.ERROR, "Error", "Error creating Developer");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Authenticator>
        {({ signOut, user }) => (
          <DefaultLayout user={user} signOut={signOut}>
            <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
              <Toast ref={toastRef} />

              <div className="flex flex-col gap-4">
                <DeveloperCreateForm
                  onSubmit={handleCreateDeveloper}
                  isLoading={isLoading}
                />
                <DeveloperDataTable
                  developers={developers}
                  loading={isLoading}
                  showToast={showToast}
                />
              </div>
            </PrimeReactProvider>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default DeveloperPage;
