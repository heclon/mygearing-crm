"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import BrokerCreateForm from "./BrokerCreateForm";
import BrokerDataTable from "./BrokerDataTable";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { createClient } from "@/lib/supabase/client";

const BrokerPage = () => {
  const { user, signOut } = useAuth();
  const [brokers, setBrokers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toastRef = useRef<Toast>(null);
  const [subscription, setSubscription] = useState<any>(null);
  const supabase = createClient();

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

  const listBrokers = useCallback(() => {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    supabase
      .from("brokers")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.error("Error fetching brokers:", error);
          setIsLoading(false);
          showToast(
            SeverityType.ERROR,
            "Error",
            "Failed to load brokers. Please try again.",
          );
        } else {
          setBrokers(data || []);
          setIsLoading(false);
        }
      });

    // Set up realtime subscription
    const newSubscription = supabase
      .channel("brokers-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "brokers" },
        () => {
          // Refetch on any change
          supabase
            .from("brokers")
            .select("*")
            .then(({ data }) => {
              if (data) setBrokers(data);
            });
        },
      )
      .subscribe();

    setSubscription(newSubscription);
  }, [subscription, showToast, supabase]);

  useEffect(() => {
    listBrokers();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [listBrokers, subscription]);

  const handleCreateBroker = async (formData: any) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("brokers")
        .insert({
          broker_id: uuidv4(),
          name: formData.name,
          abn: formData.abn || null,
          phone: formData.phone || null,
          mobile: formData.mobile || null,
          email: formData.email || "",
          brokerage_id: formData.brokerageId || null,
        })
        .select()
        .single();

      if (error) {
        console.error("API Errors:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Broker: ${error.message}`,
        );
        return;
      }

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Broker created successfully!",
      );
    } catch (error) {
      console.error("Exception when creating Broker:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Broker: ${errorMessage}`,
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
          <BrokerCreateForm
            onSubmit={handleCreateBroker}
            isLoading={isLoading}
          />
          {isLoading ? (
            <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
              <Loader />
            </div>
          ) : (
            <BrokerDataTable
              brokers={brokers}
              loading={isLoading}
              showToast={showToast}
            />
          )}
        </div>
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default BrokerPage;
