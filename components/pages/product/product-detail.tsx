"use client";

import { ShopProductCard } from "@/components/pages/shop/shop-product-card";
import {
  getDefaultVariantId,
  ProductSizeSelect,
} from "@/components/shared/product-size-select";
import { useCart } from "@/contexts/cart/cart-context";
import useFetchProducts, {
  useFetchProduct,
} from "@/hooks/product/use-fetch-products";
import { resolveMediaUrl } from "@/lib/media-url";
import { formatToNaira } from "@/lib/utils";
import { Product } from "@/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function ProductDetail({ productId }: { productId: string }) {
  const { data: product, isLoading } = useFetchProduct(productId);
  const { addItem, isMutating } = useCart();
  const { data: related = [] } = useFetchProducts({
    page: 1,
    page_size: 4,
    status: "published",
  });

  const [selectedVariantId, setSelectedVariantId] = useState("");

  useEffect(() => {
    setSelectedVariantId(getDefaultVariantId(product?.variants));
  }, [product?.id, product?.variants]);

  const relatedProducts = (related as Product[])
    .filter((p) => p.id !== productId)
    .slice(0, 4);

  const imageSrc = resolveMediaUrl(product?.image_url);

  if (isLoading) {
    return (
      <main className="px-4 py-10 md:px-8">
        <div className="mx-auto max-w-[1200px] animate-pulse">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="aspect-[3/4] bg-daura-border/60" />
            <div className="h-64 bg-daura-border/40" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="px-4 py-20 text-center md:px-8">
        <p className="text-daura-muted">This piece is no longer available.</p>
      </main>
    );
  }

  const hasVariants = (product.variants?.length ?? 0) > 0;

  const handleAdd = () => {
    if (hasVariants && !selectedVariantId) {
      toast.error("Please select a size");
      return;
    }

    addItem(product, 1, selectedVariantId || undefined);
    toast.success("Added to bag");
  };

  return (
    <main className="bg-daura-cream">
      <section className="mx-auto max-w-[1200px] px-4 py-8 md:px-8 md:py-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[3/4] overflow-hidden bg-[#ebe4dc]">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>

          <div>
            <h1 className="font-serif text-3xl text-daura-burgundy md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 font-serif text-xl text-black">
              {formatToNaira(product.price)}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-daura-muted">
              {product.description}
            </p>

            {hasVariants ? (
              <ProductSizeSelect
                id={`size-${product.id}`}
                variants={product.variants}
                value={selectedVariantId}
                onChange={setSelectedVariantId}
                className="mt-8 max-w-xs"
              />
            ) : null}

            <button
              type="button"
              disabled={isMutating}
              onClick={handleAdd}
              className="mt-8 w-full bg-daura-burgundy py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 sm:max-w-xs"
            >
              Add to bag
            </button>
          </div>
        </div>
      </section>

      <section className="border-t border-daura-border/80 px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-serif text-3xl text-daura-burgundy md:text-4xl">
            More from D&apos;aura
          </h2>
          {relatedProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {relatedProducts.map((p) => (
                <ShopProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <article key={i} className="flex flex-col">
                  <div className="relative aspect-[3/4] bg-[#e8dfd4]">
                    <div className="absolute inset-0 flex items-center justify-center font-serif text-4xl text-daura-burgundy/30">
                      D
                    </div>
                    <p className="absolute bottom-3 left-3 font-serif text-lg italic text-daura-burgundy/80">
                      Next drop
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-daura-muted">Coming soon</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}