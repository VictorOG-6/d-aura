export const API_URL = process.env.NEXT_PUBLIC_API_URL as string;
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL as string;
/** Formspree form id (e.g. `xyzabc`) or full `https://formspree.io/f/...` URL. */
export const FORMSPREE_FORM_ID =
  process.env.NEXT_PUBLIC_FORMSPREE_API ??
  process.env.NEXT_PUBLIC_FORMSPREE_API_KEY ??
  "";

/** @deprecated Use FORMSPREE_FORM_ID */
export const FORM_API = FORMSPREE_FORM_ID;
