import Image from "next/image";
import Link from "next/link";

export function AboutPageContent() {
  return (
    <main className="bg-daura-cream">
      <section className="relative overflow-hidden">
        <div className="relative h-[240px] sm:h-[320px]">
          <Image
            src="/images/banner.jpg"
            alt="D'aura editorial"
            fill
            className="object-cover object-center "
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-daura-charcoal/35" />
          <div className="relative mx-auto flex h-full max-w-[900px] flex-col justify-center px-4 text-center md:px-8">
            <h1 className="font-serif text-4xl text-white md:text-5xl">
              Our Story
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-sm text-white/90 italic md:text-base">
              The feeling you wear — crafted in Nigeria, made for the world.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1400px] items-stretch gap-20 px-4 py-14 md:px-8 md:py-20">
        <div className="lg:block hidden bg-daura-burgundy w-100 shrink-0" />
        <div className="max-w-[440px]">
          <p className="font-serif text-xl leading-relaxed text-daura-burgundy md:text-2xl">
            D&apos;aura began with a simple belief: clothing should feel as
            intentional as the woman wearing it.
          </p>
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-daura-muted md:text-base">
            <p>
              Every silhouette is designed to move with you — from quiet
              mornings to evenings that ask for more. We work in small batches,
              favouring refined fabrics and thoughtful construction over noise.
            </p>
            <p>
              This is more than fashion. It is armour, softness, and confidence
              woven into each piece — a reminder that elegance is personal.
            </p>
          </div>
          <Link
            href="/shop"
            className="mt-10 inline-flex items-center gap-2 border border-daura-burgundy px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-daura-burgundy uppercase transition-colors hover:bg-daura-burgundy hover:text-white"
          >
            Explore the collection
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
