import { FORMSPREE_FORM_ID } from "@/lib/constant";

/** Formspree submit URL from a form id or full https://formspree.io/f/... URL. */
export function getFormspreeSubmitUrl(): string | null {
  const raw = FORMSPREE_FORM_ID?.trim();
  if (!raw) return null;

  if (/^https?:\/\//i.test(raw)) {
    return raw.replace(/\/$/, "");
  }

  return `https://formspree.io/f/${raw}`;
}

export type ContactFormPayload = {
  name: string;
  contact: string;
  order?: string;
  message: string;
};

export async function submitToFormspree(payload: ContactFormPayload) {
  const endpoint = getFormspreeSubmitUrl();
  if (!endpoint) {
    throw new Error("Formspree is not configured");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      _subject: `D'aura contact from ${payload.name}`,
    }),
  });

  const data = (await response.json().catch(() => null)) as {
    error?: string;
    errors?: { message: string }[];
  } | null;

  if (!response.ok) {
    const message =
      data?.error ??
      data?.errors?.map((entry) => entry.message).join(", ") ??
      "Unable to send your message";
    throw new Error(message);
  }

  return data;
}