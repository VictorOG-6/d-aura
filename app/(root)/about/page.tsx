import { AboutPageContent } from "@/components/pages/about/about-page-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Story",
  description:
    "Learn how D'aura crafts intentional fashion — more than clothing, a feeling.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageContent />;
}