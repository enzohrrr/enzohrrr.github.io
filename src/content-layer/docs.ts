import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { z } from "zod";

import { getProductBySlug } from "./projects";

/**
 * Product documentation: `content/docs/<slug>.mdx`, where `<slug>` is the
 * product's own slug, served at `/products/<slug>/docs/`. That URL is printed
 * in plugin descriptors and Fab listings, so a slug must never change once
 * published.
 */
const docFrontmatterSchema = z.object({
  title: z.string().min(1),
  /** One-line description: lead paragraph and meta description. */
  summary: z.string().min(1),
  /** Version and support line, e.g. "Version 1.0 · Unreal Engine 5.8". */
  version: z.string().min(1),
  updated: z.coerce.date(),
  /** Fab listing of the product, once it is live. */
  fab: z.string().url().optional(),
  image: z
    .object({
      src: z.string().min(1),
      alt: z.string().min(1, "doc image needs alt text (accessibility)"),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    })
    .optional(),
});

export type Doc = z.infer<typeof docFrontmatterSchema> & {
  /** Same slug as the product it documents. */
  slug: string;
  /** Site path of the page, e.g. "/products/<slug>/docs". */
  href: string;
  body: string;
};

const DOCS_DIR = path.join(process.cwd(), "content", "docs");

let cachedDocs: Doc[] | null = null;

function readDocFile(fileName: string): Doc {
  const slug = fileName.slice(0, -".mdx".length);
  const raw = fs.readFileSync(path.join(DOCS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  const parsed = docFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid doc frontmatter in "content/docs/${fileName}":\n${issues}`);
  }
  if (!getProductBySlug(slug)) {
    throw new Error(
      `"content/docs/${fileName}" has no product: add "content/products/${fileName}".`
    );
  }

  return { ...parsed.data, slug, href: `/products/${slug}/docs`, body: content };
}

function loadAllDocs(): Doc[] {
  // Cached per build; read on every request in development so edits show.
  if (cachedDocs && process.env.NODE_ENV === "production") return cachedDocs;
  cachedDocs = fs.existsSync(DOCS_DIR)
    ? fs
        .readdirSync(DOCS_DIR)
        .filter((f) => f.endsWith(".mdx") && !f.startsWith("_") && !f.startsWith("."))
        .map(readDocFile)
        .sort((a, b) => a.title.localeCompare(b.title))
    : [];
  return cachedDocs;
}

export function getAllDocs(): Doc[] {
  return loadAllDocs();
}

export function getDocSlugs(): string[] {
  return loadAllDocs().map((doc) => doc.slug);
}

export function getDocBySlug(slug: string): Doc | null {
  return loadAllDocs().find((doc) => doc.slug === slug) ?? null;
}
