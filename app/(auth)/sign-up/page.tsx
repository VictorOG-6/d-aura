import { SignUpForm } from "@/components/pages/auth/sign-up-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Create Account",
  description: "Create your D'aura account to shop, track orders, and checkout.",
  path: "/sign-up",
});

export default function SignUpPage() {
  return <SignUpForm />;
}