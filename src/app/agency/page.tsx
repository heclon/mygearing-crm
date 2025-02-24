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

console.log("Amplify outputs for Agency:", outputs);
Amplify.configure(outputs);

const client = generateClient<Schema>();

const AgencyPage = () => {
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  function fetchAgencies() {
    client.models.Agency.observeQuery().subscribe({
      next: (data: { items: any }) => setAgencies([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Agency page mounted, fetching agencies...");
    fetchAgencies();
  }, []);

  const handleCreateAgency = async (formData: AgencyCreateFormInputValues) => {
    console.log("Starting handleCreateAgency with formData:", formData);
    setIsLoading(true);
    try {
      const agencyInput = {
        agencyId: uuidv4(),
        accountId: formData.accountId || "",
        account: formData.account || {},
        name: formData.name || "",
        email: formData.email || "",
        abn: formData.abn || "",
        phone: formData.phone || "",
        logo: formData.logo || "",
        address: formData.address || "",
        isBranch: formData.isBranch || false,
        parentAgencyId: formData.parentAgencyId || "",
        agents: [],
        // createdAt: new Date().toISOString(),
        // updatedAt: new Date().toISOString(),
      };

      console.log("Attempting to create agency with input:", agencyInput);
      console.log("Client instance:", client);
      console.log("Client models:", client.models);

      const result = await client.models.Agency.create(agencyInput);

      console.log("Create agency API response:", result);

      if (result.errors) {
        console.error("API returned errors:", result.errors);
        return;
      }

      console.log("Agency created successfully, fetching updated list...");
      await fetchAgencies();
    } catch (error) {
      console.error("Error in handleCreateAgency:", error);
    } finally {
      setIsLoading(false);
      console.log("handleCreateAgency completed");
    }
  };

  React.useEffect(() => {
    console.log("AgencyPage mounted");
    fetchAgencies();
  }, []);

  return (
    <>
      <Authenticator className="auth-wrapper">
        {({ signOut, user }) => (
          <DefaultLayout user={user} signOut={signOut}>
            <AgencyCreateForm
              onSubmit={handleCreateAgency}
              isLoading={isLoading}
            />

            <div className="mt-8">
              <ul className="space-y-4">
                {agencies.map((agency) => (
                  <li
                    key={agency.id}
                    className="flex items-center justify-between rounded bg-white p-4 shadow"
                  >
                    <div>
                      <h3 className="font-bold">{agency.name}</h3>
                      <p>{agency.email}</p>
                      <p>{agency.phone}</p>
                      <small>Address: {agency.address}</small>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          console.log("Deleting agency:", agency.agencyId);
                          await client.models.Agency.delete({
                            agencyId: agency.agencyId,
                          });
                          console.log("Agency deleted successfully");
                          setAgencies(
                            agencies.filter((a) => a.id !== agency.id),
                          );
                        } catch (error) {
                          console.error("Error deleting agency:", error);
                        }
                      }}
                      className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </DefaultLayout>
        )}
      </Authenticator>
    </>
  );
};

export default AgencyPage;
