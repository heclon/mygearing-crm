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
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  function listUsers() {
    client.models.User.observeQuery().subscribe({
      next: (data: { items: any }) => setUsers([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Investor Profile page mounted, fetching users...");
    listUsers();
  }, []);

  const handleCreateInvestorProfile = async (
    formData: InvestorProfileCreateFormInputValues,
  ) => {
    setIsLoading(true);
    try {
      // First create the Account
      const accountId = uuidv4();
      const accountResult = await client.models.Account.create({
        accountId,
        name: formData.accountName || "",
        email: formData.accountEmail || "",
        phone: formData.accountPhone || "",
        mobile: formData.accountMobile || "",
        abn: formData.abn || "",
      });

      if (accountResult.errors) {
        throw new Error("Error creating Account");
      }

      // Then create the User
      const userResult = await client.models.User.create({
        userId: uuidv4(),
        name: formData.name || "",
        lastName: formData.lastName || "",
        email: formData.email || "",
        mobile: formData.mobile || "",
        role: formData.role || "CUSTOMERS",
        accountId: accountId,
      });

      if (userResult.errors) {
        throw new Error("Error creating User");
      }

      await listUsers();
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
              <InvestorProfileCreateForm
                onSubmit={handleCreateInvestorProfile}
                isLoading={isLoading}
              />
              <Basic
                item={toastMessage}
                severity={toastSeverity}
                summary="Success!"
              />
              <InvestorProfileDataTable
                setToastMessage={setToastMessage}
                setToastSeverity={setToastSeverity}
                setShowToast={setShowToast}
                users={users}
              />
            </PrimeReactProvider>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default InvestorProfilePage;
