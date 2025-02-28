"use client";
import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import MembershipCreateForm, {
  MembershipCreateFormInputValues,
} from "./MembershipCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import MembershipDataTable from "./MembershipDataTable";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const MembershipPage = () => {
  const [memberships, setMemberships] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  function listMemberships() {
    client.models.Membership.observeQuery().subscribe({
      next: (data: { items: any }) => setMemberships([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Membership page mounted, fetching memberships...");
    listMemberships();
  }, []);

  const handleCreateMembership = async (
    formData: MembershipCreateFormInputValues,
  ) => {
    setIsLoading(true);
    try {
      const result = await client.models.Membership.create({
        membershipId: uuidv4(),
        name: formData.name || "INVESTOR",
        priceAUD: formData.priceAUD || 0,
        credits: formData.credits || 0,
      });

      if (result.errors) {
        console.error("Errors:", result.errors);
        setToastMessage("Error creating Membership");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
        return;
      }

      await listMemberships();
      setToastMessage("Membership created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Membership: ", error);
      setToastMessage("Error creating Membership");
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
            <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
              <MembershipCreateForm
                onSubmit={handleCreateMembership}
                isLoading={isLoading}
              />
              {showToast && (
                <Basic
                  item={toastMessage}
                  severity={toastSeverity}
                  summary="Success!"
                />
              )}
              <MembershipDataTable
                setToastMessage={setToastMessage}
                setToastSeverity={setToastSeverity}
                setShowToast={setShowToast}
                memberships={memberships}
              />
            </PrimeReactProvider>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default MembershipPage;
