import { SignInForm } from "@/components/pages/auth/sign-in-form";
import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";

export const metadata = createPageMetadata({
  title: "Sign In",
  description: "Sign in to your D'aura account to manage orders and checkout.",
  path: "/sign-in",
});

function SignInFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-daura-cream">
      <p className="text-sm text-daura-muted">Loading…</p>
    </main>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<SignInFallback />}>
      <SignInForm />
    </Suspense>
  );
}