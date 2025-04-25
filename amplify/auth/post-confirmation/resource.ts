import { defineFunction } from "@aws-amplify/backend";

// Defines the Lambda function resource triggered after user confirmation
export const postConfirmation = defineFunction({
  name: "post-confirmation", // Logical name for the function within Amplify
  // No environment variables needed here as config comes from getAmplifyDataClientConfig
});
