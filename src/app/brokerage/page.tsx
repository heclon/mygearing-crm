"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import BrokerageCreateForm from "./BrokerageCreateForm";
import BrokerageDataTable from "./BrokerageDataTable";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { createClient } from "@/lib/supabase/client";

const BrokeragePage = () => {
  const { user, signOut } = useAuth();
  const [brokerages, setBrokerages] = useState<any[]>([]);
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

  const listBrokerages = useCallback(() => {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    supabase
      .from("brokerages")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.error("Error fetching brokerages:", error);
          setIsLoading(false);
          showToast(
            SeverityType.ERROR,
            "Error",
            "Failed to load brokerages. Please try again.",
          );
        } else {
          setBrokerages(data || []);
          setIsLoading(false);
        }
      });

    // Set up realtime subscription
    const newSubscription = supabase
      .channel("brokerages-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "brokerages" },
        () => {
          supabase
            .from("brokerages")
            .select("*")
            .then(({ data }) => {
              if (data) setBrokerages(data);
            });
        },
      )
      .subscribe();

    setSubscription(newSubscription);
  }, [subscription, showToast, supabase]);

  useEffect(() => {
    listBrokerages();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [listBrokerages, subscription]);

  const handleCreateBrokerage = async (formData: any) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("brokerages")
        .insert({
          brokerage_id: uuidv4(),
          name: formData.name,
          abn: formData.abn || null,
          phone: formData.phone || null,
          mobile: formData.mobile || null,
          email: formData.email || "",
          account: formData.account || null,
        })
        .select()
        .single();

      if (error) {
        console.error("API Errors:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Brokerage: ${error.message}`,
        );
        return;
      }

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Brokerage created successfully!",
      );
    } catch (error) {
      console.error("Exception when creating Brokerage:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Brokerage: ${errorMessage}`,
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
          <BrokerageCreateForm
            onSubmit={handleCreateBrokerage}
            isLoading={isLoading}
          />
          {isLoading ? (
            <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
              <Loader />
            </div>
          ) : (
            <BrokerageDataTable
              brokerages={brokerages}
              loading={isLoading}
              showToast={showToast}
            />
          )}
        </div>
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default BrokeragePage;
