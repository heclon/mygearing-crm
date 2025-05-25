import type { PostConfirmationTriggerHandler } from "aws-lambda";
import { type Schema } from "../../data/resource"; // Import your generated schema type
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
// This helper gets the necessary configuration to talk to your Data API from the Lambda environment
import { getAmplifyDataClientConfig } from "@aws-amplify/backend/function/runtime";
import { env } from "$amplify/env/post-confirmation"; // Access function environment variables
import {
  CognitoIdentityProviderClient,
  AdminAddUserToGroupCommand,
} from "@aws-sdk/client-cognito-identity-provider"; // To add user to group
import { v4 as uuid } from "uuid";

// Initialize Cognito Client (outside handler for reuse)
const cognitoClient = new CognitoIdentityProviderClient({
  region: env.AWS_REGION,
});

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
  const userEmail = userAttributes.email;

  try {
    // Configure Amplify with the proper configuration
    const { resourceConfig, libraryOptions } =
      await getAmplifyDataClientConfig(env);
    Amplify.configure(resourceConfig, libraryOptions);

    const client = generateClient<Schema>();

    // Determine if this is the very first account in the system.
    const existingAccounts = await client.models.Account.list();

    let userRole: "MANAGERS" | "AGENTS" = "AGENTS"; // default
    let accountId: string | undefined;
    let agencyId: string | undefined;

    if (existingAccounts.data.length === 0) {
      // FIRST USER ─ auto-provision a new account & agency, role = MANAGERS
      userRole = "MANAGERS";

      const accountIdGenerated = uuid();
      const newAccountResp = await client.models.Account.create({
        accountId: accountIdGenerated,
        name: `${event.request.userAttributes.given_name || "User"}'s Organisation`,
        email: userEmail,
        accountType: "COMPANY",
      });

      accountId = accountIdGenerated;

      const agencyIdGenerated = uuid();
      const newAgencyResp = await client.models.Agency.create({
        agencyId: agencyIdGenerated,
        name: `${event.request.userAttributes.given_name || "User"}'s Agency`,
        accountId,
        accountType: "COMPANY",
        email: userEmail,
        abn: "000000000", // placeholder – update later via UI
        phone: event.request.userAttributes.phone_number || "",
      });

      agencyId = agencyIdGenerated;
    } else {
      // SUBSEQUENT USERS ─ attach to first agency for demo purposes
      const targetAgency = (
        await client.models.Agency.list({
          limit: 1,
        })
      ).data[0];

      if (!targetAgency) {
        throw new Error("No agency found to attach the new user");
      }

      agencyId = targetAgency.agencyId;
      accountId = targetAgency.accountId ?? undefined;

      // Enforce 10-user limit per agency
      const agencyUsers = await client.models.User.list({
        filter: { accountId: { eq: accountId } },
      });

      if (agencyUsers.data.length >= 10) {
        throw new Error("Agency has reached the maximum number of users (10)");
      }
    }

    // Add user to appropriate Cognito group
    await cognitoClient.send(
      new AdminAddUserToGroupCommand({
        UserPoolId: event.userPoolId,
        Username: event.userName,
        GroupName: userRole,
      }),
    );

    // Create User record
    const userId = event.request.userAttributes.sub;
    const newUser = await client.models.User.create({
      userId,
      name: event.request.userAttributes.given_name || "", // 'name' corresponds to first name
      lastName: event.request.userAttributes.family_name || "",
      email: userEmail,
      mobile: event.request.userAttributes.phone_number || "",
      role: userRole, // Enum value must match schema
      accountId,
    });

    // If user is an AGENT, create Agent record
    if (userRole === "AGENTS" && newUser.data && agencyId) {
      await client.models.Agent.create({
        agentId: uuid(),
        fullName: `${newUser.data.name} ${newUser.data.lastName}`.trim(),
        email: newUser.data.email,
        mobile: newUser.data.mobile ?? "",
        agencyId,
      });
    }

    console.log(`User ${event.userName} successfully processed as ${userRole}`);
  } catch (error) {
    console.error("Error in post-confirmation trigger:", error);
    // Don't throw error to avoid blocking user confirmation
  }

  // Return the event object back to Cognito
  return event;
};
