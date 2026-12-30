import { BrandMotto } from "@/components/pages/home/brand-motto";
import { CategoryEditSection } from "@/components/pages/home/category-edit-section";
import { FeaturedPiecesSection } from "@/components/pages/home/featured-pieces-section";
import { HeroSection } from "@/components/pages/home/hero-section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home",
  description:
    "D'aura — luxury fashion made to be felt. Shop new arrivals, signature sets, and everyday elegance.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryEditSection />
      <FeaturedPiecesSection />
      <BrandMotto />
    </>
  );
}