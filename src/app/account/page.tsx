"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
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
import AccountCreateForm from "./AccountCreateForm";
import AccountDataTable from "./AccountDataTable";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const AccountPage = () => {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toastRef = useRef<Toast>(null);
  const [subscription, setSubscription] = useState<any>(null);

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

  const listAccounts = useCallback(() => {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    const newSubscription = client.models.Account.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setAccounts([...data.items]);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error fetching accounts:", error);
        setIsLoading(false);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to load accounts. Please try again.",
        );
      },
    });

    setSubscription(newSubscription);
  }, [subscription, showToast]);

  useEffect(() => {
    listAccounts();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [listAccounts, subscription]);

  const handleCreateAccount = async (formData: any) => {
    setIsLoading(true);
    try {
      const result = await client.models.Account.create({
        accountId: uuidv4(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "",
        mobile: formData.mobile || "",
        abn: formData.abn || "",
        accountType: formData.accountType,
        remainingCredits: formData.remainingCredits || 0,
        membershipId: formData.membershipId,
      });

      if (result.errors) {
        console.error("API Errors:", result.errors);
        const errorMessage = result.errors.map((e) => e.message).join(", ");
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Account: ${errorMessage}`,
        );
        return;
      }

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Account created successfully!",
      );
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
                {isLoading ? (
                  <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
                    <Loader />
                  </div>
                ) : (
                  <AccountDataTable
                    accounts={accounts}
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

export default AccountPage;
