"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import InvestorProfileCreateForm from "./InvestorProfileCreateForm";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import InvestorProfileDataTable from "./InvestorProfileDataTable";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { createClient } from "@/lib/supabase/client";

const InvestorProfilePage = () => {
  const { user, signOut } = useAuth();
  const [customers, setCustomers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showToastMessage, setShowToastMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
  // Using a ref to store the subscription
  const subscriptionRef = useRef<any>(null);
  const toastRef = useRef<any>(null);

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

  const supabase = createClient();

  const setupCustomerSubscription = useCallback(() => {
    setIsLoading(true);

    // First, perform an initial fetch to get data quickly
    supabase
      .from("customers")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.error("Error fetching initial customers:", error);
          setIsLoading(false);
          showToast(
            SeverityType.ERROR,
            "Error",
            "Failed to load customers. Please try again.",
          );
        } else {
          setCustomers(data || []);
          setIsLoading(false);
        }
      });

    // Then set up a subscription for real-time updates
    const subscription = supabase
      .channel("customers-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "customers" },
        () => {
          supabase
            .from("customers")
            .select("*")
            .then(({ data }) => {
              if (data) {
                setCustomers(data);
                setIsLoading(false);
              }
            });
        },
      )
      .subscribe();

    // Store the subscription in the ref
    subscriptionRef.current = subscription;

    // Return the subscription for cleanup
    return subscription;
  }, [showToast, supabase]);

  useEffect(() => {
    console.log("Investor Profile page mounted, fetching customers...");
    // Set up the subscription
    setupCustomerSubscription();

    // Clean up the subscription when component unmounts
    return () => {
      if (subscriptionRef.current) {
        console.log("Cleaning up customer subscription");
        subscriptionRef.current.unsubscribe();
      }
    };
  }, [setupCustomerSubscription]);

  const handleCreateInvestor = async (formData: any) => {
    setIsLoading(true);
    try {
      console.log("Creating investor with data:", formData);

      const { data, error } = await supabase
        .from("customers")
        .insert({
          customer_id: uuidv4(),
          full_name: formData.fullName,
          email: formData.email,
          mobile: formData.mobile,
          abn: formData.abn || null,
        })
        .select()
        .single();

      if (error) {
        console.error("API Errors:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Investor: ${error.message}`,
        );
        return;
      }

      // No need to manually refresh - subscription will update automatically
      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Investor created successfully!",
      );
    } catch (error) {
      console.error("Exception when creating Investor:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Investor: ${errorMessage}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DefaultLayout user={user} signOut={signOut}>
      <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
        {showToastMessage && (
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
          <InvestorProfileCreateForm
            onSubmit={handleCreateInvestor}
            isLoading={isLoading}
          />
          <InvestorProfileDataTable
            customers={customers}
            loading={isLoading}
            setToastMessage={setToastMessage}
            setToastSeverity={setToastSeverity}
            setShowToast={setShowToastMessage}
          />
        </div>
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default InvestorProfilePage;
