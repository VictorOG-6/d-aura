import { API_URL, APP_URL } from "@/lib/constant";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

function getApiOrigin(): string | undefined {
  const raw = API_URL?.trim();
  if (!raw) return undefined;

  try {
    const api = new URL(raw);
    const app = APP_URL?.trim();
    if (app?.startsWith("https://") && api.protocol === "http:") {
      api.protocol = "https:";
    }
    return api.origin;
  } catch {
    return raw.replace(/\/$/, "");
  }
}

/** Normalize API upload paths for the current deployment (fixes localhost URLs on Vercel). */
export function resolveMediaUrl(imageUrl: string | undefined | null): string {
  if (!imageUrl?.trim()) return "";

  const apiOrigin = getApiOrigin();

  if (imageUrl.startsWith("data:")) {
    return imageUrl;
  }

  if (imageUrl.startsWith("/")) {
    return imageUrl;
  }

  if (/^https?:\/\//i.test(imageUrl)) {
    try {
      const parsed = new URL(imageUrl);

      if (apiOrigin) {
        const isLocal = LOCAL_HOSTS.has(parsed.hostname);
        const pointsElsewhere = parsed.origin !== apiOrigin;

        if (isLocal || pointsElsewhere) {
          return `${apiOrigin}${parsed.pathname}${parsed.search}`;
        }
      }

      if (
        parsed.protocol === "http:" &&
        apiOrigin?.startsWith("https://") &&
        !LOCAL_HOSTS.has(parsed.hostname)
      ) {
        parsed.protocol = "https:";
        return parsed.href;
      }
    } catch {
      return imageUrl;
    }

    return imageUrl;
  }

  const path = imageUrl.startsWith("uploads/")
    ? imageUrl.replace(/^uploads\//, "")
    : imageUrl;

  return apiOrigin ? `${apiOrigin}/uploads/${path}` : `/${path}`;
}