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
import BrokerCreateForm from "./BrokerCreateForm";
import BrokerDataTable from "./BrokerDataTable";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const BrokerPage = () => {
  const [brokers, setBrokers] = useState<any[]>([]);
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

  const listBrokers = useCallback(() => {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    const newSubscription = client.models.Broker.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setBrokers([...data.items]);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error fetching brokers:", error);
        setIsLoading(false);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to load brokers. Please try again.",
        );
      },
    });

    setSubscription(newSubscription);
  }, [subscription, showToast]);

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
      const result = await client.models.Broker.create({
        brokerId: uuidv4(),
        name: formData.name,
        abn: formData.abn || "",
        phone: formData.phone || "",
        mobile: formData.mobile || "",
        email: formData.email || "",
        brokerageId: formData.brokerageId,
      });

      if (result.errors) {
        console.error("API Errors:", result.errors);
        const errorMessage = result.errors.map((e) => e.message).join(", ");
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Broker: ${errorMessage}`,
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
    <>
      <Authenticator>
        {({ signOut, user }) => (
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
        )}
      </Authenticator>
    </>
  );
};

export default BrokerPage;
