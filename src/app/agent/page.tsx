"use client";
import React, { useState, useRef, useEffect } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import AgentCreateForm from "./AgentCreateForm";
import AgentDataTable from "./AgentDataTable";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const AgentPage = () => {
  const [agents, setAgents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toastRef = useRef<Toast>(null);
  const [subscription, setSubscription] = useState<any>(null);

  function listAgents() {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    const newSubscription = client.models.Agent.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setAgents([...data.items]);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error fetching agents:", error);
        setIsLoading(false);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to load agents. Please try again.",
        );
      },
    });

    setSubscription(newSubscription);
  }

  useEffect(() => {
    listAgents();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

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

  const handleCreateAgent = async (formData: any) => {
    setIsLoading(true);
    try {
      const result = await client.models.Agent.create({
        agentId: uuidv4(),
        fullName: formData.fullName,
        phone: formData.phone || "",
        mobile: formData.mobile || "",
        email: formData.email || "",
        photo: formData.photo || "",
        agencyId: formData.agencyId,
      });

      if (result.errors) {
        console.error("API Errors:", result.errors);
        const errorMessage = result.errors.map((e) => e.message).join(", ");
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Agent: ${errorMessage}`,
        );
        return;
      }

      showToast(SeverityType.SUCCESS, "Success", "Agent created successfully!");
    } catch (error) {
      console.error("Exception when creating Agent:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Agent: ${errorMessage}`,
      );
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
                <AgentCreateForm
                  onSubmit={handleCreateAgent}
                  isLoading={isLoading}
                />
                {isLoading ? (
                  <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
                    <Loader />
                  </div>
                ) : (
                  <AgentDataTable
                    agents={agents}
                    loading={isLoading}
                    showToast={showToast}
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

export default AgentPage;
