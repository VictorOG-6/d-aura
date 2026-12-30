import { API_URL } from "@/lib/constant";

/** Normalize API-relative upload paths and fall back for empty values. */
export function resolveMediaUrl(
  imageUrl: string | undefined | null,
  fallback = "/images/product-reference.png",
): string {
  if (!imageUrl?.trim()) return fallback;

  if (
    imageUrl.startsWith("/") ||
    imageUrl.startsWith("data:") ||
    /^https?:\/\//i.test(imageUrl)
  ) {
    return imageUrl;
  }

  const baseUrl = API_URL?.replace(/\/$/, "");
  const path = imageUrl.startsWith("uploads/")
    ? imageUrl
    : `uploads/${imageUrl}`;

  return baseUrl ? `${baseUrl}/${path}` : `/${path}`;
}