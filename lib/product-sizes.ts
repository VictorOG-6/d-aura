import { ProductSizeOption } from "@/types";

/** Normalize `/product/sizes` responses (string[] or `{ size }[]`). */
export function normalizeProductSizes(data: unknown): ProductSizeOption[] {
  if (!Array.isArray(data)) return [];

  return data
    .map((entry) => {
      if (typeof entry === "string") return entry.trim();
      if (entry && typeof entry === "object" && "size" in entry) {
        const size = (entry as { size?: unknown }).size;
        return typeof size === "string" ? size.trim() : "";
      }
      return "";
    })
    .filter(Boolean);
}