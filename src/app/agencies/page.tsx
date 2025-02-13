"use client";

import React from "react";
import AgencyCreateForm, {
  AgencyCreateFormInputValues,
} from "../../../ui-components/AgencyCreateForm";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { Amplify } from "aws-amplify";
import outputs from "../../../amplify_outputs.json";
Amplify.configure(outputs);

const AgencyPage = () => {
  const client = generateClient<Schema>();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = (
    fields: AgencyCreateFormInputValues,
  ): AgencyCreateFormInputValues => {
    const abnRegex = /^[0-9 ]+$/;

    if (!abnRegex.test(fields.abn as string)) {
      console.error("Invalid ABN format");
      return fields;
    }

    const saveAgency = async () => {
      setIsLoading(true);
      try {
        const { data: newAgency, errors } = await client.models.Agency.create({
          agencyId: (fields.agencyId as string) || crypto.randomUUID(),
          name: fields.name as string,
          email: fields.email as string,
          abn: fields.abn as string,
          phone: fields.phone as string,
          logo: (fields.logo as string) || null,
          address: (fields.address as string) || null,
          isBranch: (fields.isBranch as boolean) || false,
          parentAgencyId: (fields.parentAgencyId as string) || null,
          accountId: null,
        });

        if (errors) {
          console.error("Errors:", errors);
          return fields;
        }

        console.log("Created agency:", newAgency);
        return {} as AgencyCreateFormInputValues; // Reset form on success
      } catch (error) {
        console.error("Error creating agency:", error);
        return fields;
      } finally {
        setIsLoading(false);
      }
    };

    saveAgency();
    return fields;
  };

  return (
    <DefaultLayout>
      <AgencyCreateForm onSubmit={handleSubmit} />
    </DefaultLayout>
  );
};

export default AgencyPage;
