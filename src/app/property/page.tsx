"use client";
import React, { useState, useRef } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import PropertyCreateForm from "./PropertyCreateForm";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import outputs from "../../../amplify_outputs.json";
import { v4 as uuidv4 } from "uuid";
import PropertyDataTable from "./PropertyDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const PropertyPage = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);

  function listProperties() {
    client.models.Property.observeQuery().subscribe({
      next: (data: { items: any }) => setProperties([...data.items]),
    });
  }

  React.useEffect(() => {
    console.log("Property page mounted, fetching properties...");
    listProperties();
  }, []);

  const handleCreateProperty = async (formData: any) => {
    setIsLoading(true);
    try {
      const result = await client.models.Property.create({
        propertyId: uuidv4(),
        type: formData.type || "House",
        address: formData.address,
        bedrooms: formData.bedrooms || 0,
        bathrooms: formData.bathrooms || 0,
        parking: formData.parking || 0,
        garage: formData.garage || 0,
        balcony: formData.balcony || false,
        airCon: formData.airCon || false,
        openLiving: formData.openLiving || false,
        value: formData.value || 0,
        sizeSquareMeters: formData.sizeSquareMeters || 0,
        projectId: formData.projectId,
      });

      if (result.errors) {
        console.error("Errors:", result.errors);
        setToastMessage("Error creating Property");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
        return;
      }

      await listProperties();
      setToastMessage("Property created successfully!");
      setToastSeverity(SeverityType.SUCCESS);
      setShowToast(true);
    } catch (error) {
      console.error("Error creating Property: ", error);
      setToastMessage("Error creating Property");
      setToastSeverity(SeverityType.ERROR);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Authenticator>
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
                <PropertyCreateForm
                  onSubmit={handleCreateProperty}
                  isLoading={isLoading}
                />
                <PropertyDataTable
                  properties={properties}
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

export default PropertyPage;
