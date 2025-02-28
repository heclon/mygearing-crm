"use client";
import React, { useState, useRef } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import AgencyCreateForm from "./AgencyCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import AgencyDataTable from "./AgencyDataTable";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Toast } from "primereact/toast";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const AgencyPage = () => {
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
  const toastRef = useRef<Toast>(null);

  function listAgencies() {
    client.models.Agency.observeQuery().subscribe({
      next: (data: { items: any }) => setAgencies([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Agency page mounted, fetching agencies...");
    listAgencies();
  }, []);

  const handleCreateAgency = async (formData: any) => {
    setIsLoading(true);
    try {
      const result = await client.models.Agency.create({
        agencyId: uuidv4(),
        accountId: formData?.accountId || "",
        name: formData.name || "",
        email: formData.email || "",
        abn: formData.abn || "",
        phone: formData.phone || "",
        logo: formData.logo || "",
        address: formData.address || "",
        isBranch: formData.isBranch || false,
        parentAgencyId: formData.parentAgencyId || "",
      });

      if (result.errors) {
        console.error("Errors:", result.errors);
        setToastMessage("Error creating Agency");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
        toastRef.current?.show({
          severity: "error",
          summary: "Error",
          detail: "Error creating Agency",
          life: 3000,
        });
        return;
      }

      await listAgencies();
      setToastMessage("Agency created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
      toastRef.current?.show({
        severity: "success",
        summary: "Success",
        detail: "Agency created successfully!",
        life: 3000,
      });
    } catch (error) {
      console.error("Error creating Agency: ", error);
      setToastMessage("Error creating Agency");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
      toastRef.current?.show({
        severity: "error",
        summary: "Error",
        detail: "Error creating Agency",
        life: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (agency: any) => {
    console.log("Edit agency:", agency);
  };

  const handleDelete = async (agency: any) => {
    try {
      // Add API call here
      // await deleteAgency(agency.agencyId);

      toastRef.current?.show({
        severity: "success",
        summary: "Success",
        detail: "Agency deleted successfully",
        life: 3000,
      });

      // Refresh agencies list
      await listAgencies();
    } catch (error) {
      console.error("Error deleting agency:", error);
      toastRef.current?.show({
        severity: "error",
        summary: "Error",
        detail: "Failed to delete agency",
        life: 3000,
      });
    }
  };

  return (
    <>
      <Authenticator className="auth-wrapper">
        {({ signOut, user }) => (
          <DefaultLayout user={user} signOut={signOut}>
            <div className="mx-auto max-w-270">
              <Breadcrumb pageName="Agency" />
              <Toast ref={toastRef} />

              <div className="grid grid-cols-1 gap-9 sm:grid-cols-1">
                <div className="flex flex-col gap-9">
                  <AgencyCreateForm
                    onSubmit={handleCreateAgency}
                    isLoading={isLoading}
                  />
                  <AgencyDataTable
                    data={agencies}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </div>
              </div>
            </div>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default AgencyPage;
