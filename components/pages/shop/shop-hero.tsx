import Image from "next/image";

export function ShopHero() {
  return (
    <section className="relative h-[200px] overflow-hidden sm:h-[260px] md:h-[300px]">
      <Image
        src="/images/shop-hero.avif"
        alt=""
        fill
        className="object-cover object-right"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-daura-burgundy/40" />
      <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-center px-4 md:px-8">
        <h1 className="font-serif text-4xl text-white md:text-5xl">Shop</h1>
        <p className="mt-2 text-sm text-white/90 italic md:text-base">
          Discover our latest collection
        </p>
      </div>
    </section>
  );
}
