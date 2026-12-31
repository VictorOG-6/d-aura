"use client";

import { AuthField } from "@/components/pages/auth/auth-field";
import { AuthShell } from "@/components/pages/auth/auth-shell";
import { useSignUp } from "@/hooks/auth/use-sign-up";
import { API_URL } from "@/lib/constant";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const signUpSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Enter a valid email address"),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .regex(/[A-Za-z]/, "Include at least one letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export function SignUpForm() {
  const router = useRouter();
  const { mutate: signUp, isPending: isLoading } = useSignUp();
  const [isGoogleAuthLoading, setIsGoogleAuthLoading] = useState(false);

  const signInWithGoogle = () => {
    setIsGoogleAuthLoading(true);
    window.location.href = `${API_URL}/auth/google`;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(({ name, email, password }) => {
    signUp(
      { name, email, password },
      {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    );
  });

  return (
    <AuthShell
      title="Create account"
      subtitle="Join D'aura — track orders, checkout faster, and manage your studio."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-daura-burgundy underline-offset-2 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-6">
        <AuthField
          label="Full name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <AuthField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <AuthField
          label="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <AuthField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <p className="text-center text-xs leading-relaxed text-daura-muted lg:text-left">
          By creating an account you agree to our{" "}
          <Link
            href="/terms-and-condition"
            className="text-daura-burgundy underline-offset-2 hover:underline"
          >
            Terms
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy-policy"
            className="text-daura-burgundy underline-offset-2 hover:underline"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 bg-daura-burgundy py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </button>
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
