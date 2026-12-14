import type { MetadataRoute } from "next";

import { getAllDocs } from "@/content-layer/docs";
import { getAllProducts, getAllProjects } from "@/content-layer/projects";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/products", "/about", "/contact"].map(
    (route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })
  );

  const entryRoutes = [...getAllProjects(), ...getAllProducts()].map((entry) => ({
    url: `${siteConfig.url}${entry.href}`,
    lastModified: entry.date,
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));

  const docRoutes = getAllDocs().map((doc) => ({
    url: `${siteConfig.url}${doc.href}/`,
    lastModified: doc.updated,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...entryRoutes, ...docRoutes];
}
