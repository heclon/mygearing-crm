"use client";
import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import AgencyCreateForm, {
  AgencyCreateFormInputValues,
} from "./AgencyCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import AgencyDataTable from "./AgencyDataTable";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const AgencyPage = () => {
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  function listAgencies() {
    client.models.Agency.observeQuery().subscribe({
      next: (data: { items: any }) => setAgencies([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Agency page mounted, fetching agencies...");
    listAgencies();
  }, []);

  const handleCreateAgency = async (formData: AgencyCreateFormInputValues) => {
    setIsLoading(true);
    try {
      const result = await client.models.Agency.create({
        agencyId: uuidv4(),
        accountId: formData.accountId || "",
        // account: formData.account || {},
        name: formData.name || "",
        email: formData.email || "",
        abn: formData.abn || "",
        phone: formData.phone || "",
        logo: formData.logo || "",
        address: formData.address || "",
        isBranch: formData.isBranch || false,
        parentAgencyId: formData.parentAgencyId || "",
        // agents: [],
      });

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

  return (
    <>
      <Authenticator className="auth-wrapper">
        {({ signOut, user }) => (
          <DefaultLayout user={user} signOut={signOut}>
            <AgencyCreateForm
              onSubmit={handleCreateAgency}
              isLoading={isLoading}
            />

            <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
              <Basic
                item={toastMessage}
                severity={toastSeverity}
                summary="Success!"
              />
              <AgencyDataTable
                setToastMessage={setToastMessage}
                setToastSeverity={setToastSeverity}
                setShowToast={setShowToast}
                agencies={agencies}
              />
            </PrimeReactProvider>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default AgencyPage;
