import AuthLayout from "@/components/Layouts/AuthLayout";
import SigninForm from "@/components/AuthComponents/SigninForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MyGearing - Sign In",
  description: "Sign in to your MyGearing account",
};

const SignIn = () => {
  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Sign in to MyGearing"
      description="Enter your credentials to continue to your dashboard and pick up where you left off."
      footerPrompt={{
        message: "Don’t have an account yet?",
        actionLabel: "Create one",
        href: "/auth/signup",
      }}
    >
              <SigninForm />
    </AuthLayout>
  );
};

export default SignIn;
