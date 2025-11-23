import AuthLayout from "@/components/Layouts/AuthLayout";
import SignupForm from "@/components/AuthComponents/SignupForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MyGearing - Create Account",
  description: "Create your MyGearing account to start managing your organisation.",
};

const SignUp = () => {
  return (
    <AuthLayout
      eyebrow="Start for free"
      title="Create your MyGearing account"
      footerPrompt={{
        message: "Already have an account?",
        actionLabel: "Sign in",
        href: "/auth/signin",
      }}
                    >
      <SignupForm />
    </AuthLayout>
  );
};

export default SignUp;
