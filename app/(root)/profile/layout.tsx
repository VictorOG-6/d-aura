import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Your Studio",
  description: "Manage your D'aura profile, orders, and reviews.",
  path: "/profile",
});

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}