import type { ProjectMeta } from "@/content-layer/types";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/social-links";

const SCHEMA_CONTEXT = "https://schema.org";
const WEB_PROTOCOL_PATTERN = /^https?:\/\//;

function JsonLdScript({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function PersonJsonLd() {
  const profileUrls = SOCIAL_LINKS.map((link) => link.href).filter((href) =>
    WEB_PROTOCOL_PATTERN.test(href)
  );

  return (
    <JsonLdScript
      schema={{
        "@context": SCHEMA_CONTEXT,
        "@type": "Person",
        name: SITE.name,
        jobTitle: SITE.role,
        description: SITE.tagline,
        url: SITE.url,
        email: `mailto:${SITE.email}`,
        sameAs: profileUrls,
      }}
    />
  );
}

export function ProjectJsonLd({ project }: { project: ProjectMeta }) {
  const keywords = [...project.categories, ...project.technologies].join(", ");
  const image = project.banner ? `${SITE.url}${project.banner}` : undefined;

  return (
    <JsonLdScript
      schema={{
        "@context": SCHEMA_CONTEXT,
        "@type": "CreativeWork",
        name: project.title,
        abstract: project.summary,
        url: `${SITE.url}${project.href}`,
        image,
        dateCreated: project.date.toISOString(),
        keywords,
        creator: {
          "@type": "Person",
          name: SITE.name,
          url: SITE.url,
        },
      }}
    />
  );
}
