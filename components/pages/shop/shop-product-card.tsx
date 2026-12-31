"use client";

import {
  getDefaultVariantId,
  ProductSizeSelect,
} from "@/components/shared/product-size-select";
import { useCart } from "@/contexts/cart/cart-context";
import { resolveMediaUrl } from "@/lib/media-url";
import { formatToNaira } from "@/lib/utils";
import { Product } from "@/types";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function ShopProductCard({ product }: { product: Product }) {
  const { addItem, isMutating } = useCart();
  const imageSrc = resolveMediaUrl(product.image_url);
  const hasVariants = (product.variants?.length ?? 0) > 0;
  const [selectedVariantId, setSelectedVariantId] = useState(() =>
    getDefaultVariantId(product.variants),
  );

  useEffect(() => {
    setSelectedVariantId(getDefaultVariantId(product.variants));
  }, [product.id, product.variants]);

  const handleAdd = () => {
    if (hasVariants && !selectedVariantId) {
      toast.error("Please select a size");
      return;
    }
    addItem(product, 1, selectedVariantId || undefined);
    toast.success("Added to cart");
  };

  return (
    <article className="flex flex-col">
      <div className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-[#ebe4dc]">
        <Link href={`/products/${product.id}`} className="block h-full w-full">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : null}
        </Link>
        <button
          type="button"
          className="absolute top-3 right-3 text-daura-muted transition-colors hover:text-daura-burgundy"
          aria-label={`Save ${product.name}`}
        >
          <Heart className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      <div className="mt-3 flex flex-1 flex-col gap-2">
        <Link
          href={`/products/${product.id}`}
          className="font-medium text-daura-charcoal hover:text-daura-burgundy"
        >
          {product.name}
        </Link>
        <p className="font-semibold text-black">
          {formatToNaira(product.price)}
        </p>
        {hasVariants ? (
          <ProductSizeSelect
            id={`shop-size-${product.id}`}
            variants={product.variants}
            value={selectedVariantId}
            onChange={setSelectedVariantId}
            showLabel={false}
            selectClassName="py-1.5 text-xs"
          />
        ) : null}
        <button
          type="button"
          disabled={isMutating}
          onClick={handleAdd}
          className="mt-1 w-full rounded-md bg-daura-burgundy py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}