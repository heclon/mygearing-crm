"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import InvestmentPlanCreateForm from "./InvestmentPlanCreateForm";
import InvestmentPlanDataTable from "./InvestmentPlanDataTable";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { createClient } from "@/lib/supabase/client";

const InvestmentPlanPage = () => {
  const { user, signOut } = useAuth();
  const [investmentPlans, setInvestmentPlans] = useState<any[]>([]);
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

  const listInvestmentPlans = useCallback(() => {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    supabase
      .from("investment_plans")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.error("Error fetching investment plans:", error);
          setIsLoading(false);
          showToast(
            SeverityType.ERROR,
            "Error",
            "Failed to load investment plans. Please try again.",
          );
        } else {
          setInvestmentPlans(data || []);
          setIsLoading(false);
        }
      });

    // Set up realtime subscription
    const newSubscription = supabase
      .channel("investment-plans-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "investment_plans" },
        () => {
          supabase
            .from("investment_plans")
            .select("*")
            .then(({ data }) => {
              if (data) setInvestmentPlans(data);
            });
        },
      )
      .subscribe();

    setSubscription(newSubscription);
  }, [subscription, showToast, supabase]);

  useEffect(() => {
    listInvestmentPlans();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [listInvestmentPlans, subscription]);

  const handleCreateInvestmentPlan = async (formData: any) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("investment_plans")
        .insert({
          investment_plan_id: uuidv4(),
          customer_id: formData.customerId,
          legal_entity_id: formData.legalEntityId || null,
          property_id: formData.propertyId || null,
          notes: formData.notes || null,
        })
        .select()
        .single();

      if (error) {
        console.error("API Errors:", error);
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Investment Plan: ${error.message}`,
        );
        return;
      }

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Investment Plan created successfully!",
      );
    } catch (error) {
      console.error("Exception when creating Investment Plan:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Investment Plan: ${errorMessage}`,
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
          <InvestmentPlanCreateForm
            onSubmit={handleCreateInvestmentPlan}
            isLoading={isLoading}
          />
          {isLoading ? (
            <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
              <Loader />
            </div>
          ) : (
            <InvestmentPlanDataTable
              investmentPlans={investmentPlans}
              loading={isLoading}
              showToast={showToast}
            />
          )}
        </div>
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default InvestmentPlanPage;
