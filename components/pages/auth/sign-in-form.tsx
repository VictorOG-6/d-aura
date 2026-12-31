"use client";

import { AuthField } from "@/components/pages/auth/auth-field";
import { AuthShell } from "@/components/pages/auth/auth-shell";
import { useSignIn } from "@/hooks/auth/use-sign-in";
import { API_URL } from "@/lib/constant";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const signInSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/profile";

  const { mutate: signIn, isPending: isLoading } = useSignIn();
  const [isGoogleAuthLoading, setIsGoogleAuthLoading] = useState(false);

  const signInWithGoogle = () => {
    setIsGoogleAuthLoading(true);
    window.location.href = `${API_URL}/auth/google`;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = handleSubmit((values) => {
    signIn(values, {
      onSuccess: () => {
        router.push(redirectTo.startsWith("/") ? redirectTo : "/profile");
        router.refresh();
      },
    });
  });

  return (
    <AuthShell
      title="Sign in"
      subtitle="Welcome back. Enter your details to continue."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-daura-burgundy underline-offset-2 hover:underline"
          >
            Create one
          </Link>
        </>
      }
    >
      <form
        onSubmit={onSubmit}
        className="flex w-full flex-col gap-6"
      >
        <AuthField
          label="Username"
          type="text"
          autoComplete="username"
          error={errors.username?.message}
          {...register("username")}
        />
        <AuthField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 flex w-full items-center justify-center gap-2 bg-daura-burgundy py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Signing in…
            </>
          ) : (
            "Sign in"
          )}
        </button>
        <Link
          href="/shop"
          className="text-center text-xs tracking-wide text-daura-muted uppercase underline-offset-2 hover:text-daura-burgundy hover:underline"
        >
          Continue as guest
        </Link>
      </form>
      <div className="mt-4 flex w-full justify-center">
        <button
          type="button"
          onClick={signInWithGoogle}
          disabled={isGoogleAuthLoading || isLoading}
          className="w-62.5 flex items-center justify-center gap-4 border border-[#333333] text-[#333333] text-sm py-3 cursor-pointer"
        >
          <Image
            src="/images/google_logo.png"
            alt="Google Logo"
            width={16}
            height={16}
          />
          {isGoogleAuthLoading ? "Signing in..." : "Sign in with Google"}
        </button>
      </div>
    </AuthShell>
  );
}
