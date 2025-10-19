"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import ProjectCreateForm from "./ProjectCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import ProjectDataTable from "./ProjectDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import { Toast } from "primereact/toast";
import { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const ProjectPage = () => {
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
    const newSubscription = client.models.Project.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setProjects([...data.items]);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error fetching projects:", error);
        setIsLoading(false);
        showToast(
          SeverityType.ERROR,
          "Error",
          "Failed to load projects. Please try again.",
        );
      },
    });

    setSubscription(newSubscription);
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
      const result = await client.models.Project.create({
        projectId: uuidv4(),
        name: formData.name,
        address: formData.address,
        units: formData.units,
        developerId: formData.developerId || "123",
        // assignments: [],
        // properties: [],
      });

      console.log("Project creation result:", result);

      if (result.errors) {
        console.error("API Errors:", result.errors);
        const errorMessage = result.errors.map((e) => e.message).join(", ");
        showToast(
          SeverityType.ERROR,
          "Error",
          `Error creating Project: ${errorMessage}`,
        );
        return;
      }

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
    <>
      <Authenticator>
        {({ signOut, user }) => (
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
        )}
      </Authenticator>
    </>
  );
};

export default ProjectPage;
