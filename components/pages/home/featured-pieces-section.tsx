"use client";

import {
  getDefaultVariantId,
  ProductSizeSelect,
} from "@/components/shared/product-size-select";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCart } from "@/contexts/cart/cart-context";
import useFetchProducts from "@/hooks/product/use-fetch-products";
import { resolveMediaUrl } from "@/lib/media-url";
import { formatToNaira } from "@/lib/utils";
import { Product } from "@/types";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const fallbackFeatured: Pick<
  Product,
  "id" | "name" | "price" | "image_url" | "description"
>[] = [
  {
    id: "mirage",
    name: "The Striped Elegance Set",
    price: 180000,
    image_url: "/images/product-reference.png",
    description: "Striped bandeau with draped trousers.",
  },
  {
    id: "burgundy-maxi",
    name: "Burgundy Maxi Dress",
    price: 195000,
    image_url: "/images/shop-hero.png",
    description: "Fluid silk gown in deep wine.",
  },
  {
    id: "cream-set",
    name: "Cream Tailored Set",
    price: 165000,
    image_url: "/images/hero-home.jpg",
    description: "Structured blazer and wide-leg trouser.",
  },
];

function FeaturedCard({
  product,
  fullProduct,
}: {
  product: (typeof fallbackFeatured)[number];
  fullProduct?: Product;
}) {
  const { addItem, isMutating } = useCart();
  const isLive = Boolean(fullProduct);
  const hasVariants = (fullProduct?.variants?.length ?? 0) > 0;
  const [selectedVariantId, setSelectedVariantId] = useState(() =>
    getDefaultVariantId(fullProduct?.variants),
  );

  useEffect(() => {
    setSelectedVariantId(getDefaultVariantId(fullProduct?.variants));
  }, [fullProduct?.id, fullProduct?.variants]);

  const imageSrc = resolveMediaUrl(product.image_url);

  const handleAdd = () => {
    if (fullProduct) {
      if (hasVariants && !selectedVariantId) {
        toast.error("Please select a size");
        return;
      }
      addItem(fullProduct, 1, selectedVariantId || undefined);
      toast.success("Added to bag");
      return;
    }
    toast.message("Demo piece — browse the shop for live inventory.");
  };

  return (
    <article className="flex h-85 w-130 shrink-0 items-stretch bg-[#F8EBE0] shadow-md">
      <Link
        href={`/products/${product.id}`}
        className="relative h-full w-70 shrink-0 overflow-hidden"
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col py-2 px-4">
        <div className="w-full flex justify-end">
          <button
            type="button"
            className="text-daura-muted transition-colors hover:text-daura-burgundy cursor-pointer"
            aria-label={`Add ${product.name} to wishlist`}
          >
            <Heart className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>
        <div className="mt-4 flex flex-1 flex-col gap-4">
          <Link href={`/products/${product.id}`}>
            <h3 className="pr-8 font-serif text-lg text-daura-charcoal md:text-xl cursor-pointer">
              {product.name}
            </h3>
          </Link>
          <p className="font-serif text-lg text-black md:text-xl">
            {formatToNaira(product.price)}
          </p>
          <div className="min-h-9">
            {isLive && hasVariants ? (
              <ProductSizeSelect
                id={`featured-size-${product.id}`}
                variants={fullProduct?.variants}
                value={selectedVariantId}
                onChange={setSelectedVariantId}
                showLabel={false}
                selectClassName="py-1.5 text-xs"
              />
            ) : null}
          </div>
        </div>
        <button
          type="button"
          disabled={isMutating}
          onClick={handleAdd}
          className="mt-auto w-full border border-daura-burgundy py-2.5 text-[10px] font-medium tracking-[0.2em] text-daura-burgundy uppercase transition-colors hover:bg-daura-burgundy hover:text-white disabled:opacity-50 cursor-pointer"
        >
          Add to bag
        </button>
      </div>
    </article>
  );
}

export function FeaturedPiecesSection() {
  const { data: products } = useFetchProducts({
    page: 1,
    page_size: 3,
    status: "published",
  });

  const liveProducts =
    products && products.length >= 3
      ? (products as Product[]).slice(0, 3)
      : null;

  const items = liveProducts
    ? liveProducts.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image_url: resolveMediaUrl(p.image_url),
        description: p.description,
      }))
    : fallbackFeatured;

  return (
    <section className="bg-daura-cream py-14 md:py-20">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <SectionHeading className="mb-10 md:mb-14">
          Featured Pieces
        </SectionHeading>
        <div className="flex items-stretch justify-start gap-6 overflow-x-auto md:gap-8">
          {items.map((product, index) => (
            <FeaturedCard
              key={product.id}
              product={product}
              fullProduct={liveProducts?.[index]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
