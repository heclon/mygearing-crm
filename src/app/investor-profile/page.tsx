"use client";
import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import InvestorProfileCreateForm, {
  InvestorProfileCreateFormInputValues,
} from "./InvestorProfileCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import InvestorProfileDataTable from "./InvestorProfileDataTable";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const InvestorProfilePage = () => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  function listCustomers() {
    client.models.Customer.observeQuery().subscribe({
      next: (data: { items: any }) => setCustomers([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Investor Profile page mounted, fetching customers...");
    listCustomers();
  }, []);

  const handleCreateInvestorProfile = async (
    formData: InvestorProfileCreateFormInputValues,
  ) => {
    setIsLoading(true);
    try {
      // Then create the Customer
      const customerResult = await client.models.Customer.create({
        customerId: uuidv4(),
        fullName: formData.fullName || "",
        abn: formData.abn || "",
        email: formData.email || "",
        mobile: formData.mobile || "",
      });

      if (customerResult.errors) {
        throw new Error("Error creating Customer");
      }

      await listCustomers();
      setToastMessage("Investor Profile created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Investor Profile: ", error);
      setToastMessage("Error creating Investor Profile");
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
              {showToast && (
                <Basic
                  item={toastMessage}
                  severity={toastSeverity}
                  summary="Success!"
                />
              )}
              <div className="flex flex-col gap-4">
                <InvestorProfileCreateForm
                  onSubmit={handleCreateInvestorProfile}
                  isLoading={isLoading}
                />
                <InvestorProfileDataTable
                  customers={customers}
                  loading={isLoading}
                  setToastMessage={setToastMessage}
                  setToastSeverity={setToastSeverity}
                  setShowToast={setShowToast}
                />
              </div>
            </PrimeReactProvider>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default InvestorProfilePage;
