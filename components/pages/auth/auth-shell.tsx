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

      <main className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:px-14">
        <div className="mb-10">
          <Logo />
        </div>
        <h1 className="font-serif text-3xl text-daura-burgundy md:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-daura-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-8 text-sm text-daura-muted">{footer}</p>
      </main>
    </div>
  );
}
