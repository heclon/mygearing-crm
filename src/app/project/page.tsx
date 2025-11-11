"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import ProjectCreateForm from "./ProjectCreateForm";
import { v4 as uuidv4 } from "uuid";
import ProjectDataTable from "./ProjectDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";
import { useAuth } from "@/hooks/useSupabaseAuth";
// TODO: Replace with Prisma/GraphQL queries
// import { supabase } from "@/lib/supabase/client";

const ProjectPage = () => {
  const { user, signOut } = useAuth();
  const [projects, setProjects] = useState<any[]>([]);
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

  const listProjects = useCallback(() => {
    if (subscription) {
      subscription.unsubscribe();
    }

    setIsLoading(true);
    // TODO: Replace with Prisma/GraphQL query
    console.log("TODO: Implement listProjects with Prisma/GraphQL");
    setIsLoading(false);
  }, [subscription, showToast]);

  useEffect(() => {
    console.log("Project page mounted, fetching Projects...");
    listProjects();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [listProjects, subscription]);

  const handleCreateProject = async (formData: any) => {
    console.log("Creating Project with data:", formData);
    setIsLoading(true);
    try {
      // TODO: Replace with Prisma/GraphQL mutation
      console.log("TODO: Implement createProject with Prisma/GraphQL", {
        projectId: uuidv4(),
        name: formData.name,
        address: formData.address,
        units: formData.units,
        developerId: formData.developerId || "123",
      });

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Project created successfully!",
      );
    } catch (error) {
      console.error("Exception when creating Project:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      showToast(
        SeverityType.ERROR,
        "Error",
        `Error creating Project: ${errorMessage}`,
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
          <ProjectCreateForm
            onSubmit={handleCreateProject}
            isLoading={isLoading}
          />
          {isLoading ? (
            <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
              <Loader />
            </div>
          ) : (
            <ProjectDataTable
              projects={projects}
              loading={isLoading}
              showToast={showToast}
            />
          )}
        </div>
      </PrimeReactProvider>
    </DefaultLayout>
  );
};

export default ProjectPage;
