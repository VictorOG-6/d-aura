import { Logo } from "@/components/layout/logo";
import Image from "next/image";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden lg:block">
        <Image
          src="/images/banner-alt.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-daura-burgundy/45" />
        {/* <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <p className="font-serif text-3xl leading-snug">
            The feeling you wear — welcome back to D&apos;aura.
          </p>
          <p className="mt-4 max-w-sm text-sm text-white/85">
            Sign in to track orders, save pieces to your bag, and manage your
            studio.
          </p>
        </div> */}
      </aside>

      <main className="flex flex-col items-center justify-center px-4 py-12 text-center sm:px-8 lg:items-stretch lg:px-14 lg:text-left">
        <div className="mb-10 w-full max-w-md lg:max-w-none">
          <Logo className="mx-auto lg:mx-0" />
        </div>
        <h1 className="w-full max-w-md font-serif text-3xl text-daura-burgundy md:text-4xl lg:max-w-none">
          {title}
        </h1>
        <p className="mt-2 w-full max-w-md text-sm text-daura-muted lg:max-w-none">
          {subtitle}
        </p>
        <div className="mt-8 flex w-full max-w-md flex-col items-center lg:max-w-none lg:items-stretch">
          {children}
        </div>
        <p className="mt-8 w-full max-w-md text-sm text-daura-muted lg:max-w-none">
          {footer}
        </p>
      </main>
    </div>
  );
}
