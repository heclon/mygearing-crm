import type { PostConfirmationTriggerHandler } from "aws-lambda";
import { type Schema } from "../../data/resource"; // Import your generated schema type
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
// This helper gets the necessary configuration to talk to your Data API from the Lambda environment
import { getAmplifyDataClientConfig } from "@aws-amplify/backend-function/runtime";
import { env } from "$amplify/env/post-confirmation"; // Access function environment variables
import { v4 as uuidv4 } from "uuid";
import {
  CognitoIdentityProviderClient,
  AdminAddUserToGroupCommand,
} from "@aws-sdk/client-cognito-identity-provider"; // To add user to group

// Initialize Cognito Client (outside handler for reuse)
const cognitoClient = new CognitoIdentityProviderClient({});

// Configure the Amplify Data client inside the Lambda environment
// This must be awaited at the top level in ES modules
const config = await getAmplifyDataClientConfig(env);
Amplify.configure(config);

// Create the Data client instance (outside handler for reuse)
const client = generateClient<Schema>();

// The main handler function
export const handler: PostConfirmationTriggerHandler = async (event) => {
  console.log(
    "Received post-confirmation event:",
    JSON.stringify(event, null, 2),
  );

  // Ensure this trigger runs only for sign-up confirmation, not other events
  if (event.triggerSource !== "PostConfirmation_ConfirmSignUp") {
    console.log(
      "Trigger source is not PostConfirmation_ConfirmSignUp. Skipping.",
    );
    return event;
  }

  const { userAttributes } = event.request;
  const groupName = "MANAGERS"; // Explicitly set the role

  try {
    // Step 1: Add the user to the specified Cognito group
    console.log(
      `Attempting to add user ${event.userName} to group ${groupName}`,
    );
    const groupParams = {
      GroupName: groupName,
      UserPoolId: event.userPoolId,
      Username: event.userName, // Use userName (usually the UUID) for group commands
    };
    await cognitoClient.send(new AdminAddUserToGroupCommand(groupParams));
    console.log(
      `Successfully added user ${event.userName} to group ${groupName}`,
    );

    // Step 2: Create the User record in DynamoDB using the Amplify Data client
    console.log(
      `Attempting to create User record for email: ${userAttributes.email}`,
    );
    const userId = uuidv4(); // Generate a unique ID for the User record

    await client.models.User.create({
      userId: userId,
      // Use attributes passed during signup, provide defaults if necessary
      name: userAttributes.name || "FirstName", // Default if 'name' attribute wasn't provided
      lastName: userAttributes.family_name || "LastName", // Default if 'family_name' wasn't provided
      email: userAttributes.email, // Email is guaranteed by Cognito config
      mobile: userAttributes.phone_number || null, // Use null if phone_number is optional/missing
      role: groupName, // Assign the MANAGERS role
      // accountId: null, // Set accountId if needed, otherwise defaults based on schema
      // profilePicture: null, // Set profilePicture if needed
    });

    console.log(
      `Successfully created User record with userId ${userId} for email ${userAttributes.email}`,
    );
  } catch (error) {
    console.error(
      `Error during post-confirmation for user ${event.userName}:`,
      error,
    );
    // It's generally recommended NOT to throw the error here
    // Let Cognito complete the confirmation even if DB write or group add fails
    // You might want to add monitoring/alerting for these failures
  }

  // Return the event object back to Cognito
  return event;
};
