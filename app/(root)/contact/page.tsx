import { ContactPageContent } from "@/components/pages/contact/contact-page-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Talk to D'aura about sizing, delivery, or your order. WhatsApp, email, and message form.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageContent />;
}