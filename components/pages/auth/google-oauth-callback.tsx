"use client";

import { completeOAuthSession } from "@/lib/auth-session";
import { userKeys } from "@/lib/react-query/query-keys";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type GoogleOAuthCallbackProps = {
  defaultRedirect?: string;
};

export function GoogleOAuthCallback({
  defaultRedirect = "/profile",
}: GoogleOAuthCallbackProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [error, setError] = useState("");
  const [status, setStatus] = useState("Processing authentication...");

  useEffect(() => {
    const run = async () => {
      try {
        const accessToken = searchParams.get("access_token");
        const refreshToken = searchParams.get("refresh_token");
        const redirectTo =
          searchParams.get("redirect")?.trim() || defaultRedirect;

        if (!accessToken || !refreshToken) {
          setError("Authentication failed. Missing tokens.");
          setStatus("");
          setTimeout(() => router.push("/sign-in"), 3000);
          return;
        }

        setStatus("Creating your session…");
        await completeOAuthSession(accessToken, refreshToken);
        await queryClient.invalidateQueries({ queryKey: userKeys.me });

        setStatus("Success! Redirecting…");
        const path = redirectTo.startsWith("/") ? redirectTo : defaultRedirect;
        router.replace(path);
        router.refresh();
      } catch (err) {
        console.error("OAuth callback error:", err);
        setError(err instanceof Error ? err.message : "Authentication failed");
        setStatus("");
        setTimeout(() => router.push("/sign-in"), 3000);
      }
    };

    void run();
  }, [defaultRedirect, queryClient, router, searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-daura-cream px-4">
      <div className="w-full max-w-md border border-daura-border bg-white p-8 text-center shadow-sm">
        {error ? (
          <>
            <h2 className="font-serif text-xl text-daura-burgundy">
              Authentication failed
            </h2>
            <p className="mt-3 text-sm text-daura-muted">{error}</p>
            <p className="mt-4 text-xs text-daura-muted">
              Redirecting to sign in…
            </p>
          </>
        ) : (
          <>
            <div
              className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-daura-border border-t-daura-burgundy"
              aria-hidden
            />
            <p className="text-sm text-daura-charcoal">{status}</p>
          </>
        )}
      </div>
    </div>
  );
}

export function GoogleOAuthCallbackFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-daura-cream">
      <p className="text-sm text-daura-muted">Loading…</p>
    </div>
  );
}