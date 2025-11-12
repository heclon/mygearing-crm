"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import PropertyCreateForm from "./PropertyCreateForm";
import { v4 as uuidv4 } from "uuid";
import PropertyDataTable from "./PropertyDataTable";
import { PrimeReactProvider } from "primereact/api";
import Tailwind from "primereact/passthrough/tailwind";
import Basic, { SeverityType } from "@/components/Toast/Basic";
import { Toast } from "primereact/toast";
import { useAuth } from "@/hooks/useSupabaseAuth";
// TODO: Replace with Prisma/GraphQL queries
// import { supabase } from "@/lib/supabase/client";

const PropertyPage = () => {
  const { user, signOut } = useAuth();
  const [properties, setProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toastRef = useRef<Toast>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastSeverity, setToastSeverity] = useState(SeverityType.SUCCESS);
  // Using a ref to store the subscription
  const subscriptionRef = useRef<any>(null);

  // Function to show toast using the ref
  const showToast = useCallback(
    (severity: SeverityType, summary: string, detail: string) => {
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
    },
    [],
  );

  const setupPropertySubscription = useCallback(() => {
    setIsLoading(true);

    // TODO: Replace with Prisma/GraphQL query
    console.log("TODO: Implement listProperties with Prisma/GraphQL");
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Capture the ref value at the start of the effect
    const subscription = subscriptionRef.current;
    
    console.log("Property page mounted, fetching properties...");
    // Set up the subscription
    setupPropertySubscription();

    // Clean up the subscription when component unmounts
    return () => {
      if (subscription) {
        console.log("Cleaning up property subscription");
        subscription.unsubscribe();
      }
    };
  }, [setupPropertySubscription]);

  const handleCreateProperty = async (formData: any) => {
    setIsLoading(true);
    try {
      // TODO: Replace with Prisma/GraphQL mutation
      console.log("TODO: Implement createProperty with Prisma/GraphQL", {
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

      // No need to manually refresh - subscription will update automatically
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
  );
};

export default PropertyPage;
