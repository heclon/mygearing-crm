"use client";
import React, { useState, useEffect } from "react";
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
  const [isLoading, setIsLoading] = useState(false);
  const [showToastMessage, setShowToastMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  function listCustomers() {
    client.models.Customer.observeQuery().subscribe({
      next: (data: { items: any }) => setCustomers([...data.items]),
      error: (error) => {
        console.error("Error fetching customers:", error);
        setIsLoading(false);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to load customers. Please try again.",
        );
      },
    });
  }

  useEffect(() => {
    console.log("Investor Profile page mounted, fetching customers...");
    listCustomers();
  }, []);

  const showToast = (
    severity: SeverityType,
    summary: string,
    detail: string,
  ) => {
    setToastSeverity(severity);
    setToastMessage(detail);
    setShowToastMessage(true);
  };

  // In the handleCreateInvestor function
  const handleCreateInvestor = async (formData: any) => {
    setIsLoading(true);
    try {
      console.log("Creating investor with data:", formData);

      const result = await client.models.Customer.create({
        customerId: uuidv4(),
        fullName: formData.fullName,
        phone: formData.phone || null,
        email: formData.email,
        mobile: formData.mobile,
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

      // Fix: Only show toast once here, not in the form component
      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Investor created successfully!",
      );

      // Reset form via the form reference instead of internally
      // This part depends on how your form is implemented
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
                  summary="Success!"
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
