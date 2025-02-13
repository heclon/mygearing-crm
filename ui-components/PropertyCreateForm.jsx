"use client";
import React, { useState } from 'react';

export default function PropertyCreateForm() {
  const initialValues = {
    propertyId: '',
    type: '',
    address: '',
    bedrooms: '',
    bathrooms: '',
    parking: '',
    garage: '',
    balcony: false,
    airCon: false,
    openLiving: false,
    value: '',
    sizeSquareMeters: '',
  };

  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = null;
    
    if (name === 'propertyId' && !value) {
      error = 'Property ID is required';
    }
    if (name === 'address' && !value) {
      error = 'Address is required';
    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));

    return error;
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    validateField(name, value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // In a real app, this would be an API call
    console.log('Submitting form data:', formData);
  };

  const resetForm = () => {
    setFormData(initialValues);
    setErrors({});
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">
          Create Property
        </h3>
      </div>

      <form className="flex flex-col gap-5.5 p-6.5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2">
          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Property ID *
            </label>
            <input
              type="text"
              placeholder="Enter property ID"
              value={formData.propertyId}
              onChange={(e) => handleChange('propertyId', e.target.value)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.propertyId ? 'border-danger' : 'border-stroke'
              }`}
            />
            {errors.propertyId && (
              <span className="text-sm text-danger">{errors.propertyId}</span>
            )}
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            >
              <option value="">Please select an option</option>
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Address *
            </label>
            <input
              type="text"
              placeholder="Enter address"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className={`w-full rounded border-[1.5px] bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                errors.address ? 'border-danger' : 'border-stroke'
              }`}
            />
            {errors.address && (
              <span className="text-sm text-danger">{errors.address}</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Bedrooms
              </label>
              <input
                type="number"
                placeholder="Number of bedrooms"
                value={formData.bedrooms}
                onChange={(e) => handleChange('bedrooms', e.target.value)}
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Bathrooms
              </label>
              <input
                type="number"
                placeholder="Number of bathrooms"
                value={formData.bathrooms}
                onChange={(e) => handleChange('bathrooms', e.target.value)}
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Parking Spaces
              </label>
              <input
                type="number"
                placeholder="Number of parking spaces"
                value={formData.parking}
                onChange={(e) => handleChange('parking', e.target.value)}
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Garage Spaces
              </label>
              <input
                type="number"
                placeholder="Number of garage spaces"
                value={formData.garage}
                onChange={(e) => handleChange('garage', e.target.value)}
                className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
              />
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-3 gap-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="balcony"
                checked={formData.balcony}
                onChange={(e) => handleChange('balcony', e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor="balcony" className="text-sm font-medium">
                Balcony
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="airCon"
                checked={formData.airCon}
                onChange={(e) => handleChange('airCon', e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor="airCon" className="text-sm font-medium">
                Air Con
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="openLiving"
                checked={formData.openLiving}
                onChange={(e) => handleChange('openLiving', e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor="openLiving" className="text-sm font-medium">
                Open Living
              </label>
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Property Value
            </label>
            <input
              type="number"
              placeholder="Enter property value"
              value={formData.value}
              onChange={(e) => handleChange('value', e.target.value)}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
              Size (Square Meters)
            </label>
            <input
              type="number"
              placeholder="Enter size in square meters"
              value={formData.sizeSquareMeters}
              onChange={(e) => handleChange('sizeSquareMeters', e.target.value)}
              className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            />
          </div>
        </div>

        <div className="flex justify-end gap-4.5">
          <button
            onClick={resetForm}
            className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
            type="button"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={Object.values(errors).some((e) => e)}
            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90 disabled:cursor-not-allowed disabled:bg-opacity-50"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}