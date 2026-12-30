import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

export function HeroSection() {
  return (
    <section
      className="h-170 flex items-center justify-start relative overflow-hidden"
      style={{
        backgroundImage: "url('/images/home-hero.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto max-w-[1400px] w-full">
        <div className="flex flex-col justify-center px-4 py-12 md:px-8 md:py-16 lg:py-24">
          <HeroEyebrow />
          <h1 className="mt-6 max-w-md font-serif text-3xl leading-tight tracking-wide text-daura-burgundy uppercase sm:text-4xl md:text-[2.75rem]">
            The art of being you
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-daura-muted md:text-base">
            Pieces that move with you. Made to be felt.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex w-fit items-center gap-2 bg-daura-burgundy px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-90"
          >
            Shop new arrivals
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroEyebrow() {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-daura-burgundy" />
      <p className="text-[10px] font-medium tracking-[0.25em] text-daura-charcoal uppercase sm:text-[11px]">
        The new season edit
      </p>
    </div>
  );
}
