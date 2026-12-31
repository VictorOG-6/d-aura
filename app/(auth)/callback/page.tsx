import {
  GoogleOAuthCallback,
  GoogleOAuthCallbackFallback,
} from "@/components/pages/auth/google-oauth-callback";
import { Suspense } from "react";

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<GoogleOAuthCallbackFallback />}>
      <GoogleOAuthCallback />
    </Suspense>
  );
}