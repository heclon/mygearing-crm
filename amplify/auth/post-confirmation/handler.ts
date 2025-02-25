import { PostConfirmationTriggerEvent } from "aws-lambda";
import {
  CognitoIdentityProviderClient,
  AdminAddUserToGroupCommand,
} from "@aws-sdk/client-cognito-identity-provider";

const cognitoClient = new CognitoIdentityProviderClient({});

export const handler = async (event: PostConfirmationTriggerEvent) => {
  try {
    const groupParams = {
      GroupName: "ADMINISTRATORS", // or 'MANAGERS' depending on your needs
      UserPoolId: event.userPoolId,
      Username: event.userName,
    };

    await cognitoClient.send(new AdminAddUserToGroupCommand(groupParams));

    return event;
  } catch (error) {
    console.error("Error adding user to group:", error);
    throw error;
  }
};
