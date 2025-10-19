"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import InvestorProfileCreateForm from "./InvestorProfileCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import InvestorProfileDataTable from "./InvestorProfileDataTable";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const InvestorProfilePage = () => {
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

  const setupCustomerSubscription = useCallback(() => {
    setIsLoading(true);

    // First, perform an initial fetch to get data quickly
    client.models.Customer.list().then(({ data, errors }) => {
      if (errors) {
        console.error("Error fetching initial customers:", errors);
      } else if (data) {
        setCustomers(data);
        setIsLoading(false);
      }
    });

    // Then set up a subscription for real-time updates
    const subscription = client.models.Customer.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setCustomers([...data.items]);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error in customer subscription:", error);
        setIsLoading(false);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to load customers. Please try again.",
        );
      },
    });

    // Store the subscription in the ref
    subscriptionRef.current = subscription;

    // Return the subscription for cleanup
    return subscription;
  }, [showToast]);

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

      const result = await client.models.Customer.create({
        customerId: uuidv4(),
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile,
        abn: formData.abn || null,
      });

      if (result.errors) {
        console.error("API Errors:", result.errors);
        const errorMessage = result.errors.map((e) => e.message).join(", ");
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Investor: ${errorMessage}`,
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
    <>
      <Authenticator className="auth-wrapper">
        {({ signOut, user }) => (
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
        )}
      </Authenticator>
    </>
  );
};

export default InvestorProfilePage;
