"use client";
import React, { useState, useRef, useEffect } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import AccountCreateForm from "./AccountCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import AccountDataTable from "./AccountDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const AccountPage = () => {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const toastRef = useRef<Toast>(null);
  const [subscription, setSubscription] = useState<any>(null);

  function listAccounts() {
    // Clean up previous subscription if exists
    if (subscription) {
      subscription.unsubscribe();
    }

    const newSubscription = client.models.Account.observeQuery().subscribe({
      next: (data: { items: any }) => setAccounts([...data.items]),
    });

    setSubscription(newSubscription);
  }

  useEffect(() => {
    console.log("Account page mounted, fetching accounts...");
    listAccounts();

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

  const handleCreateAccount = async (formData: any) => {
    console.log("Creating account with data:", formData);
    setIsLoading(true);
    try {
      // Map frontend type values to the correct enum values expected by the API
      let accountType;
      switch (formData.type) {
        case "Individual":
          accountType = "INDIVIDUAL";
          break;
        case "Company":
          accountType = "COMPANY";
          break;
        case "Trust":
          accountType = "TRUST";
          break;
        case "SMSF":
          accountType = "SMSF";
          break;
        default:
          accountType = "INDIVIDUAL";
      }

      const result = await client.models.Account.create({
        accountId: uuidv4(),
        name: formData.name,
        accountType: formData.type as
          | "INDIVIDUAL"
          | "COMPANY"
          | "TRUST"
          | "SMSF",
        email: formData.email,
        phone: formData.phone || null,
        mobile: formData.mobile || null,
        abn: formData.abn || null,
      });

      console.log("Account creation result:", result);
    } catch (error) {
      console.error("Exception when creating Account:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Account: ${errorMessage}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ... existing code ...

  // ... existing code ...

  return (
    <>
      <Authenticator>
        {({ signOut, user }) => (
          <DefaultLayout user={user} signOut={signOut}>
            <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
              <Toast ref={toastRef} />

              <div className="flex flex-col gap-4">
                <AccountCreateForm
                  onSubmit={handleCreateAccount}
                  isLoading={isLoading}
                />
                <AccountDataTable
                  accounts={accounts}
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

export default AccountPage;
