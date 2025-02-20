"use client";

import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import AgencyCreateForm from "./AgencyCreateForm";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";

Amplify.configure(outputs);
const client = generateClient<Schema>();

const AgencyPage = () => {
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAgencies = async () => {
    try {
      const { data } = await client.models.Agency.list({
        authMode: "apiKey",
      });
      console.log("Fetched agencies:", data);
      setAgencies(data);
    } catch (error) {
      console.error("Error fetching agencies:", error);
    }
  };

  React.useEffect(() => {
    fetchAgencies();
  }, []);

  const handleCreateAgency = async (formData: {
    agencyId: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    abn: string;
    parentAgencyId?: string;
    agents: string[];
  }) => {
    setIsLoading(true);
    try {
      const agencyData = {
        ...formData,
        id: uuidv4(), // Add UUID here
      };
      const result = await client.models.Agency.create(agencyData);

      if (result.errors) {
        console.error("Errors:", result.errors);
        return;
      }

      await fetchAgencies();
    } catch (error) {
      console.error("Error creating agency:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DefaultLayout>
      <AgencyCreateForm onSubmit={handleCreateAgency} isLoading={isLoading} />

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
                    await client.models.Agency.delete({
                      agencyId: agency.agencyId,
                    });
                    setAgencies(
                      agencies.filter((a) => a.agencyId !== agency.agencyId),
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
  );
};

export default AgencyPage;
