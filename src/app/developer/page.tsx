"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import DeveloperCreateForm from "./DeveloperCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import DeveloperDataTable from "./DeveloperDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const DeveloperPage = () => {
  const [developers, setDevelopers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showToastMessage, setShowToastMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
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

  const listDevelopers = useCallback(() => {
    setIsLoading(true);
    client.models.Developer.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setDevelopers([...data.items]);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error fetching developers:", error);
        setIsLoading(false);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to load developers. Please try again.",
        );
      },
    });
  }, [showToast]);

  useEffect(() => {
    listDevelopers();
  }, [listDevelopers]);

  const handleCreateDeveloper = async (formData: any) => {
    setIsLoading(true);
    try {
      console.log("Creating developer with data:", formData);

      const result = await client.models.Developer.create({
        developerId: uuidv4(),
        name: formData.name,
        email: formData.email,
        // phone: formData.phone || "123",
        // accountId: formData.accountId || "123",
        website: formData.website || null,
      });

      if (result.errors) {
        console.error("API Errors:", result.errors);
        const errorMessage = result.errors.map((e) => e.message).join(", ");
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Developer: ${errorMessage}`,
        );
        return;
      }

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Developer created successfully!",
      );
    } catch (error) {
      console.error("Exception when creating Developer:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Developer: ${errorMessage}`,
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
                <DeveloperCreateForm
                  onSubmit={handleCreateDeveloper}
                  isLoading={isLoading}
                />
                {isLoading ? (
                  <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
                    <Loader />
                  </div>
                ) : (
                  <DeveloperDataTable
                    developers={developers}
                    loading={false}
                    setToastMessage={setToastMessage}
                    setToastSeverity={setToastSeverity}
                    setShowToast={setShowToastMessage}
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

export default DeveloperPage;
