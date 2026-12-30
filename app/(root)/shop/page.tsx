import { ShopCatalog } from "@/components/pages/shop/shop-catalog";
import { ShopHero } from "@/components/pages/shop/shop-hero";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Shop",
  description:
    "Discover the latest D'aura collection — dresses, sets, and refined essentials.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <>
      <ShopHero />
      <div className="bg-daura-cream">
        <ShopCatalog />
      </div>
    </>
  );
}