export const SITE_NAME = "D'aura";
export const SITE_TAGLINE = "the feeling you wear...";

export const ANNOUNCEMENT =
  process.env.NEXT_PUBLIC_ANNOUNCEMENT ??
  "COMPLIMENTARY DELIVERY ON ORDERS OVER ₦150,000";

export const CONTACT = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "+234 000 000 0000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "d-aura@gmail.com",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "@theaura.label_",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_SHOP_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
] as const;
