"use client";
import React from "react";

const FormElements = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="rounded-md border border-stroke bg-white p-6 shadow-default dark:border-strokedark dark:bg-boxdark">
        <h2 className="mb-6 text-2xl font-bold">Form Elements</h2>
        <p className="mb-8 text-gray-600">
          This page is under construction. Form elements will be added here.
        </p>

        {/* Placeholder for actual form elements */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 p-6 text-center">
            <p>Input Field Placeholder</p>
          </div>
          <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 p-6 text-center">
            <p>Select Field Placeholder</p>
          </div>
          <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 p-6 text-center">
            <p>Checkbox Field Placeholder</p>
          </div>
          <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 p-6 text-center">
            <p>Radio Field Placeholder</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormElements;
