import type { Metadata } from "next";
import { APP_URL } from "@/lib/constant";

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageSeoOptions): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const alternates = APP_URL
    ? { canonical: `${APP_URL.replace(/\/$/, "")}${canonicalPath}` }
    : undefined;

  return {
    title,
    description,
    alternates,
    openGraph: {
      title: `${title} | D'aura`,
      description,
    },
  };
}