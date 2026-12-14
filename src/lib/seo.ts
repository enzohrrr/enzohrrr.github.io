import type { Metadata } from "next";

import { SITE } from "@/data/site";

type PageMetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
};

export function buildMetadata({
  title,
  description = SITE.tagline,
  path = "/",
  type = "website",
}: PageMetadataOptions = {}): Metadata {
  const url = `${SITE.url}${path}`;
  const resolvedTitle = title
    ? `${title} — ${SITE.name}`
    : `${SITE.name} — ${SITE.role}`;

  return {
    title: resolvedTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: resolvedTitle,
      description,
      siteName: SITE.name,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
    },
  };
}
