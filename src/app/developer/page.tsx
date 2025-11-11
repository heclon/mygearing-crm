"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import DeveloperCreateForm from "./DeveloperCreateForm";
import { v4 as uuidv4 } from "uuid";
import DeveloperDataTable from "./DeveloperDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import { useAuth } from "@/hooks/useSupabaseAuth";
// TODO: Replace with Prisma/GraphQL queries
// import { supabase } from "@/lib/supabase/client";

const DeveloperPage = () => {
  const { user, signOut } = useAuth();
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
    // TODO: Replace with Prisma/GraphQL query
    console.log("TODO: Implement listDevelopers with Prisma/GraphQL");
    setIsLoading(false);
  }, [showToast]);

  useEffect(() => {
    listDevelopers();
  }, [listDevelopers]);

  const handleCreateDeveloper = async (formData: any) => {
    setIsLoading(true);
    try {
      // TODO: Replace with Prisma/GraphQL mutation
      console.log("TODO: Implement createDeveloper with Prisma/GraphQL", {
        developerId: uuidv4(),
        name: formData.name,
        email: formData.email,
        website: formData.website || null,
      });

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
  );
};

export default DeveloperPage;
