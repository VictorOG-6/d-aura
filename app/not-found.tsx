import { Logo } from "@/components/layout/logo";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-daura-cream px-4 py-16 text-center">
      <Logo className="mb-10" />
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-daura-muted">
        404
      </p>
      <h1 className="mt-3 font-serif text-3xl text-daura-burgundy md:text-4xl">
        This page isn&apos;t in the collection
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-daura-muted">
        The link may be broken or the piece may have moved. Return to D&apos;aura
        and keep exploring.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="bg-daura-burgundy px-8 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Back to home
        </Link>
        <Link
          href="/shop"
          className="border border-daura-border px-8 py-3.5 text-sm font-medium text-daura-charcoal transition-colors hover:bg-white"
        >
          Shop the edit
        </Link>
      </div>
    </main>
  );
}