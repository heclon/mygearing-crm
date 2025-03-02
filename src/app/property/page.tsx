"use client";
import React, { useState, useRef, useEffect } from "react";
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
import { Toast } from "primereact/toast";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const PropertyPage = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const toastRef = useRef<Toast>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
  const [subscription, setSubscription] = useState<any>(null);

  function listProperties() {
    // Clean up previous subscription if exists
    if (subscription) {
      subscription.unsubscribe();
    }

    const newSubscription = client.models.Property.observeQuery().subscribe({
      next: (data: { items: any }) => setProperties([...data.items]),
    });

    setSubscription(newSubscription);
  }

  useEffect(() => {
    console.log("Property page mounted, fetching properties...");
    listProperties();

    // Cleanup subscription on unmount
    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  // Function to show toast using the ref
  const showToast = (
    severity: SeverityType,
    summary: string,
    detail: string,
  ) => {
    if (toastRef.current) {
      toastRef.current.show({
        severity: severity.toLowerCase() as
          | "success"
          | "info"
          | "warn"
          | "error",
        summary: summary,
        detail: detail,
        life: 3000,
      });
    }
  };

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
        showToast(SeverityType.ERROR, "Error", "Error creating Property");
        return;
      }

      // Use a direct call instead of the subscription to avoid double updates
      await client.models.Property.list().then((data) => {
        setProperties(data.data);
      });

      showToast(
        SeverityType.SUCCESS,
        "Success",
        "Property created successfully!",
      );
    } catch (error) {
      console.error("Error creating Property: ", error);
      showToast(SeverityType.ERROR, "Error", "Error creating Property");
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
              <Toast ref={toastRef} />

              <div className="flex flex-col gap-4">
                <PropertyCreateForm
                  onSubmit={handleCreateProperty}
                  isLoading={isLoading}
                />
                <PropertyDataTable
                  properties={properties}
                  loading={isLoading}
                  showToast={showToast}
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
