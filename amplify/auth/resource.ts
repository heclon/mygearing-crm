import { defineAuth } from "@aws-amplify/backend";
import { postConfirmation } from "./post-confirmation/resource";

/**
 * Define and configure your auth resource
 * @see https://docs.amplify.aws/gen2/build-a-backend/auth
 */
export const auth = defineAuth({
  loginWith: {
    email: {
      verificationEmailStyle: "CODE",
      verificationEmailSubject: "Welcome to myGearing!",
      verificationEmailBody: (createCode) =>
        `Use this code to confirm your account: ${createCode()}`,
      userInvitation: {
        emailSubject: "Welcome to myGearing!",
        emailBody: (user, code) =>
          `We're happy to have you here! You can now login with username ${user()} and temporary password ${code()}`,
      },
    },
  },

  groups: ["ADMINISTRATORS", "MANAGERS", "AGENTS", "CUSTOMERS"],
  triggers: {
    postConfirmation,
  },
  access: (allow) => [allow.resource(postConfirmation).to(["addUserToGroup"])],
  multifactor: {
    mode: "OPTIONAL",
    totp: true,
  },
});
