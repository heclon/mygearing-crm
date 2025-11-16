"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import LenderCreateForm from "./LenderCreateForm";
import LenderDataTable from "./LenderDataTable";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { createClient } from "@/lib/supabase/client";

const LenderPage = () => {
  const { user, signOut } = useAuth();
  const [lenders, setLenders] = useState<any[]>([]);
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

  const listLenders = useCallback(() => {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    supabase
      .from("lenders")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.error("Error fetching lenders:", error);
          setIsLoading(false);
          showToast(
            SeverityType.ERROR,
            "Error",
            "Failed to load lenders. Please try again.",
          );
        } else {
          setLenders(data || []);
          setIsLoading(false);
        }
      });

    // Set up realtime subscription
    const newSubscription = supabase
      .channel("lenders-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "lenders" },
        () => {
          supabase
            .from("lenders")
            .select("*")
            .then(({ data }) => {
              if (data) setLenders(data);
            });
        },
      )
      .subscribe();

    setSubscription(newSubscription);
  }, [subscription, showToast, supabase]);

  useEffect(() => {
    listLenders();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [listLenders, subscription]);

  const handleCreateLender = async (formData: any) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("lenders")
        .insert({
          lender_id: uuidv4(),
          name: formData.name,
          abn: formData.abn || null,
          email: formData.email || "",
          phone: formData.phone || null,
          address: formData.address || null,
          account: formData.account || null,
        })
        .select()
        .single();

      if (error) {
        console.error("API Errors:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Lender: ${error.message}`,
        );
        return;
      }

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Lender created successfully!",
      );
    } catch (error) {
      console.error("Exception when creating Lender:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Lender: ${errorMessage}`,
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
          <LenderCreateForm
            onSubmit={handleCreateLender}
            isLoading={isLoading}
          />
          {isLoading ? (
            <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
              <Loader />
            </div>
          ) : (
            <LenderDataTable
              lenders={lenders}
              loading={isLoading}
              showToast={showToast}
            />
          )}
        </div>
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default LenderPage;
