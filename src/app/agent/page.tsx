"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import AgentCreateForm from "./AgentCreateForm";
import AgentDataTable from "./AgentDataTable";
import { useAuth } from "@/hooks/useSupabaseAuth";
// TODO: Replace with Prisma/GraphQL queries
// import { supabase } from "@/lib/supabase/client";

const AgentPage = () => {
  const { user, signOut } = useAuth();
  const [agents, setAgents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toastRef = useRef<Toast>(null);
  const subscriptionRef = useRef<any>(null);

  const showToast = useCallback(
    (severity: SeverityType, summary: string, detail: string) => {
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
    },
    [],
  );

  const setupAgentSubscription = useCallback(() => {
    setIsLoading(true);
    // TODO: Replace with Prisma/GraphQL query
    console.log("TODO: Implement listAgents with Prisma/GraphQL");
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Capture the ref value at the start of the effect
    const subscription = subscriptionRef.current;
    
    console.log("Agent page mounted, fetching agents...");
    setupAgentSubscription();

    return () => {
      if (subscription) {
        console.log("Cleaning up agent subscription");
        subscription.unsubscribe();
      }
    };
  }, [setupAgentSubscription]);

  const handleCreateAgent = async (formData: any) => {
    setIsLoading(true);
    try {
      // TODO: Replace with Prisma/GraphQL mutation
      console.log("TODO: Implement createAgent with Prisma/GraphQL", {
        agentId: uuidv4(),
        fullName: formData.fullName,
        phone: formData.phone || "",
        mobile: formData.mobile || "",
        email: formData.email || "",
        photo: formData.photo || "",
        agencyId: formData.agencyId,
      });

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
  );
};

export default AgentPage;
