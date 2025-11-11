import * as Yup from "yup";
import { validateABN as validateABNFunction } from "../components/common/ABNInput";

// Function to validate ABN using the official algorithm
const validateABN = (abn: string): boolean => {
  // Remove any spaces or non-digit characters
  const cleanABN = abn.replace(/[^0-9]/g, "");

  // Check if it's exactly 11 digits
  if (cleanABN.length !== 11) {
    return false;
  }

  // Weights for each position as per ABR documentation
  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];

  try {
    // Step 1: Subtract 1 from the first digit
    const digits = cleanABN.split("").map(Number);
    digits[0] = digits[0] - 1;

    // Step 2 & 3: Multiply each digit by its weight and sum
    const sum = digits.reduce((acc, digit, index) => {
      return acc + digit * weights[index];
    }, 0);

    // Step 4 & 5: Check if sum is divisible by 89 (remainder = 0)
    return sum % 89 === 0;
  } catch {
    return false;
  }
};

export const agencyValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Agency name is required")
    .min(2, "Name must be at least 2 characters")
    .matches(/^[A-Za-z\s]+$/, "Only alphabetic characters are allowed"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  abn: Yup.string()
    .required("ABN is required")
    .test("is-valid-abn", "Invalid ABN - please check the number", (value) =>
      value ? validateABNFunction(value) : false,
    ),
  phone: Yup.string()
    .required("Phone is required")
    .min(8, "Phone number seems too short"),
  address: Yup.string()
    .required("Address is required")
    .min(5, "Address should be at least 5 characters"),
  isBranch: Yup.boolean(),
});

export const investorValidationSchema = Yup.object().shape({
  fullName: Yup.string()
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters")
    .matches(/^[A-Za-z\s]+$/, "Only alphabetic characters are allowed"),
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email format"),
  mobile: Yup.string()
    .required("Mobile is required")
    .min(8, "Mobile number seems too short"),
  abn: Yup.string().test(
    "is-valid-abn",
    "Invalid ABN - please check the number",
    (value) => !value || value === "" || validateABNFunction(value),
  ),
});

export const agentValidationSchema = Yup.object().shape({
  agentId: Yup.string(),
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9+\s()-]+$/, "Invalid phone number format")
    .required("Phone number is required"),
  abn: Yup.string()
    .matches(/^[0-9]{11}$/, "ABN must be exactly 11 digits")
    .required("ABN is required"),
  agencyId: Yup.string().required("Agency is required"),
});

export const investmentPlanValidationSchema = Yup.object().shape({
  planId: Yup.string(),
  name: Yup.string()
    .required("Plan name is required")
    .min(2, "Plan name must be at least 2 characters")
    .max(100, "Plan name must not exceed 100 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  minInvestment: Yup.number()
    .required("Minimum investment is required")
    .positive("Minimum investment must be positive")
    .min(1000, "Minimum investment must be at least $1,000"),
  maxInvestment: Yup.number()
    .required("Maximum investment is required")
    .positive("Maximum investment must be positive")
    .min(
      Yup.ref("minInvestment"),
      "Maximum investment must be greater than minimum investment",
    ),
  expectedReturn: Yup.number()
    .required("Expected return is required")
    .positive("Expected return must be positive")
    .max(100, "Expected return cannot exceed 100%"),
  duration: Yup.number()
    .required("Duration is required")
    .positive("Duration must be positive")
    .integer("Duration must be a whole number"),
});

export const propertyValidationSchema = Yup.object().shape({
  propertyId: Yup.string(),
  name: Yup.string()
    .required("Property name is required")
    .min(2, "Property name must be at least 2 characters")
    .max(100, "Property name must not exceed 100 characters"),
  address: Yup.string()
    .required("Address is required")
    .min(5, "Address must be at least 5 characters"),
  propertyType: Yup.string()
    .required("Property type is required")
    .oneOf(
      ["HOUSE", "APARTMENT", "TOWNHOUSE", "LAND"],
      "Invalid property type",
    ),
  price: Yup.number()
    .required("Price is required")
    .positive("Price must be positive")
    .min(100000, "Price must be at least $100,000"),
  bedrooms: Yup.number()
    .required("Number of bedrooms is required")
    .positive("Number of bedrooms must be positive")
    .integer("Number of bedrooms must be a whole number"),
  bathrooms: Yup.number()
    .required("Number of bathrooms is required")
    .positive("Number of bathrooms must be positive")
    .integer("Number of bathrooms must be a whole number"),
  area: Yup.number()
    .required("Area is required")
    .positive("Area must be positive")
    .integer("Area must be a whole number"),
  projectId: Yup.string().required("Project is required"),
});

export const developerValidationSchema = Yup.object().shape({
  developerId: Yup.string(),
  name: Yup.string()
    .required("Developer name is required")
    .min(2, "Developer name must be at least 2 characters")
    .max(100, "Developer name must not exceed 100 characters"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9+\s()-]+$/, "Invalid phone number format")
    .required("Phone number is required"),
  abn: Yup.string()
    .matches(/^[0-9]{11}$/, "ABN must be exactly 11 digits")
    .required("ABN is required"),
  address: Yup.string()
    .required("Address is required")
    .min(5, "Address must be at least 5 characters"),
});

export const projectValidationSchema = Yup.object().shape({
  projectId: Yup.string(),
  name: Yup.string()
    .required("Project name is required")
    .min(2, "Project name must be at least 2 characters")
    .max(100, "Project name must not exceed 100 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  location: Yup.string()
    .required("Location is required")
    .min(5, "Location must be at least 5 characters"),
  startDate: Yup.date()
    .required("Start date is required")
    .min(new Date(), "Start date must be in the future"),
  endDate: Yup.date()
    .required("End date is required")
    .min(Yup.ref("startDate"), "End date must be after start date"),
  totalUnits: Yup.number()
    .required("Total units is required")
    .positive("Total units must be positive")
    .integer("Total units must be a whole number"),
  developerId: Yup.string().required("Developer is required"),
});
