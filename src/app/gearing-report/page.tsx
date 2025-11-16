"use client";
import React, { useState } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import AgencyCreateForm, {
  AgencyCreateFormInputValues,
} from "./gearing-report";
import { v4 as uuidv4 } from "uuid";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { createClient } from "@/lib/supabase/client";

const AgencyPage = () => {
  const { user, signOut } = useAuth();
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const supabase = createClient();

  function fetchAgencies() {
    setIsLoading(true);
    supabase
      .from("agencies")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          console.error("Error fetching agencies:", error);
        } else {
          setAgencies(data || []);
        }
        setIsLoading(false);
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
      const { data, error } = await supabase
        .from("agencies")
        .insert({
          agency_id: uuidv4(),
          account_id: formData?.accountId || null,
          name: formData.name || "",
          account_type: formData.accountType as
            | "INDIVIDUAL"
            | "COMPANY"
            | "TRUST"
            | "SMSF"
            | null,
          email: formData.email || "",
          abn: formData.abn || "",
          phone: formData.phone || "",
          logo: formData.logo || null,
          address: formData.address || null,
          is_branch: formData.isBranch || false,
          parent_agency_id: formData.parentAgencyId || null,
        })
        .select()
        .single();

      console.log("Create agency API response:", { data, error });

      if (error) {
        console.error("API returned errors:", error);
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
    console.log("GearingReportPage mounted");
    fetchAgencies();
  }, []);

  return (
    <DefaultLayout user={user} signOut={signOut}>
      <AgencyCreateForm
        onSubmit={handleCreateAgency}
        isLoading={isLoading}
      />

      <div className="mt-8">
        <ul className="space-y-4">
          {agencies.map((agency) => (
            <li
              key={agency.agency_id}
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
                    console.log("Deleting agency:", agency.agency_id);
                    const { error } = await supabase
                      .from("agencies")
                      .delete()
                      .eq("agency_id", agency.agency_id);
                    if (error) {
                      console.error("Error deleting agency:", error);
                    } else {
                      console.log("Agency deleted successfully");
                      setAgencies(
                        agencies.filter((a) => a.agency_id !== agency.agency_id),
                      );
                    }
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
