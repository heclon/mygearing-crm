import { defineFunction } from "@aws-amplify/backend-function";

export const postConfirmation = defineFunction({
  entry: "./handler.ts",
  name: "post-confirmation",
  permissions: [
    {
      actions: ["cognito-idp:AdminAddUserToGroup"],
      resources: ["*"],
    },
  ],
});
