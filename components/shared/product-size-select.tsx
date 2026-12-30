"use client";

import { cn } from "@/lib/utils";
import { ProductVariant } from "@/types";

type ProductSizeSelectProps = {
  variants?: ProductVariant[];
  value: string;
  onChange: (variantId: string) => void;
  className?: string;
  selectClassName?: string;
  label?: string;
  showLabel?: boolean;
  id?: string;
};

export function ProductSizeSelect({
  variants,
  value,
  onChange,
  className,
  selectClassName,
  label = "Size",
  showLabel = true,
  id = "product-size",
}: ProductSizeSelectProps) {
  const options = variants?.filter((variant) => variant.id && variant.size) ?? [];

  if (options.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      {showLabel ? (
        <label htmlFor={id} className="text-sm font-medium text-black">
          {label}
        </label>
      ) : null}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={showLabel ? undefined : label}
        className={cn(
          "mt-2 w-full border border-daura-border bg-white px-2.5 py-2 text-sm text-black outline-none focus:border-daura-burgundy",
          !showLabel && "mt-0",
          selectClassName,
        )}
      >
        {options.map((variant) => (
          <option key={variant.id} value={variant.id}>
            {variant.size.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}

export function getDefaultVariantId(variants?: ProductVariant[]) {
  return variants?.find((variant) => variant.id)?.id ?? "";
}