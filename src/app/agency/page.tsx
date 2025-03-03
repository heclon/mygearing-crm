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
import { Toast } from "primereact/toast";
import AgencyDataTable from "./AgencyDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import Loader from "@/components/common/Loader";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const AgencyPage = () => {
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true); // Set initially to true
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
  const toast = useRef<Toast>(null);

  function listAgencies() {
    setIsLoading(true); // Set loading to true when fetching data
    client.models.Agency.observeQuery().subscribe({
      next: (data: { items: any }) => {
        setAgencies([...data.items]);
        setIsLoading(false); // Set loading to false when data is loaded
      },
      error: (error) => {
        console.error("Error fetching agencies:", error);
        setIsLoading(false); // Also set loading to false on error
      },
    });
  }

  React.useEffect(() => {
    console.log("Agency page mounted, fetching agencies...");
    listAgencies();
  }, []);

  const handleCreateAgency = async (formData: any) => {
    setIsLoading(true);
    try {
      const agencyData = {
        agencyId: uuidv4(),
        accountId: formData?.accountId || "777",
        name: formData.name || "",
        email: formData.email || "",
        abn: formData.abn || "",
        phone: formData.phone || "",
        logo: formData.logo || "",
        address: formData.address || "",
        isBranch: formData.isBranch || false,
        parentAgencyId: formData.parentAgencyId || "",
      };

      console.log("Data being sent to API:", agencyData);

      const result = await client.models.Agency.create(agencyData);

      if (result.errors) {
        console.error("Errors:", result.errors);
        setToastMessage("Error creating Agency");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
        return;
      }

      await listAgencies();
      setToastMessage("Agency created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Agency: ", error);
      setToastMessage("Error creating Agency");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (agency: any) => {
    console.log("Edit agency:", agency);
  };

  return (
    <>
      <Authenticator className="auth-wrapper">
        {({ signOut, user }) => (
          <DefaultLayout user={user} signOut={signOut}>
            <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
              {showToast && (
                <Basic
                  item={toastMessage}
                  severity={toastSeverity}
                  summary="Success!"
                />
              )}
              <div className="flex flex-col gap-4">
                <AgencyCreateForm
                  onSubmit={handleCreateAgency}
                  isLoading={isLoading}
                />
                {isLoading ? (
                  <div className="rounded-sm border border-stroke bg-white p-10 shadow-default dark:border-strokedark dark:bg-boxdark">
                    <Loader />
                  </div>
                ) : (
                  <AgencyDataTable
                    agencies={agencies}
                    loading={isLoading}
                    setToastMessage={setToastMessage}
                    setToastSeverity={setToastSeverity}
                    setShowToast={setShowToast}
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

export default AgencyPage;
