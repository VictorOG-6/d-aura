import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";

const categories = [
  {
    title: "New Arrivals",
    href: "/shop?category=new",
    image: "/images/edit-1.avif",
  },
  {
    title: "Signature Sets",
    href: "/shop?category=sets",
    image: "/images/edit-2.avif",
  },
  {
    title: "Everyday Elegance",
    href: "/shop?category=everyday",
    image: "/images/edit-3.avif",
  },
] as const;

export function CategoryEditSection() {
  return (
    <section className="bg-daura-cream px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading className="mb-10 md:mb-14">
          The D&apos;aura Edit
        </SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className={`object-cover transition-transform duration-500 group-hover:scale-105`}
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-serif text-xl text-white md:text-2xl">
                {cat.title}
              </p>
              <div className="absolute bottom-3 left-5 bg-white h-0.5 w-20 duration-300 transition-all group-hover:w-28" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
