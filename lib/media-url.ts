import { API_URL } from "@/lib/constant";

/** Normalize API-relative upload paths; returns empty string when no URL. */
export function resolveMediaUrl(imageUrl: string | undefined | null): string {
  if (!imageUrl?.trim()) return "";

  const baseUrl = API_URL?.trim().replace(/\/$/, "");

  if (
    imageUrl.startsWith("/") ||
    imageUrl.startsWith("data:") ||
    /^https?:\/\//i.test(imageUrl)
  ) {
    if (/^https?:\/\//i.test(imageUrl) && baseUrl) {
      try {
        const parsed = new URL(imageUrl);
        const uploadsIndex = parsed.pathname.indexOf("/uploads/");
        if (uploadsIndex !== -1) {
          const pathFromUploads = parsed.pathname.slice(uploadsIndex + 1);
          const apiOrigin = new URL(baseUrl).origin;
          if (parsed.origin !== apiOrigin) {
            return `${baseUrl}/${pathFromUploads}${parsed.search}`;
          }
        }
      } catch {
        // keep original URL
      }
    }
    return imageUrl;
  }

  const path = imageUrl.startsWith("uploads/")
    ? imageUrl
    : `uploads/${imageUrl}`;

  return baseUrl ? `${baseUrl}/${path}` : `/${path}`;
}