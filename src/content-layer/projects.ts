import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import { CATEGORIES, projectFrontmatterSchema, type Category } from "./schema";
import type { Collection, Project, ProjectMeta } from "./types";

/**
 * Content repository for projects (`content/projects/`) and products
 * (`content/products/`, the plugins sold on Fab). Both use the same
 * frontmatter and page layout; only their section and URL differ.
 *
 * The ONLY module that touches the filesystem for this content. Everything
 * else (pages, components, sitemap, metadata) consumes the typed functions
 * exported here. Swapping MDX files for a headless CMS later means rewriting
 * just this file.
 */

const CONTENT_DIR = path.join(process.cwd(), "content");
const MDX_EXTENSION = ".mdx";

function isContentFile(fileName: string): boolean {
  // Skip the documented template and any partials (leading underscore/dot).
  return (
    fileName.endsWith(MDX_EXTENSION) &&
    !fileName.startsWith("_") &&
    !fileName.startsWith(".")
  );
}

function readEntry(collection: Collection, fileName: string): Project {
  const slug = fileName.slice(0, -MDX_EXTENSION.length);
  const raw = fs.readFileSync(path.join(CONTENT_DIR, collection, fileName), "utf8");
  const { data, content } = matter(raw);

  const parsed = projectFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
      .join("\n");
    throw new Error(
      `Invalid frontmatter in "content/${collection}/${fileName}":\n${issues}`
    );
  }

  const fm = parsed.data;
  return {
    ...fm,
    slug,
    collection,
    href: `/${collection}/${slug}`,
    body: content,
    cover: fm.thumbnail ?? fm.banner,
    year: fm.date.getFullYear(),
  };
}

/**
 * Read + validate each collection once per build. Cached at module scope so a
 * build doesn't re-read the filesystem for each consumer. In development the
 * files are read on every request, so content edits show on refresh.
 */
const cache = new Map<Collection, Project[]>();
const useCache = process.env.NODE_ENV === "production";

function load(collection: Collection): Project[] {
  const cached = useCache ? cache.get(collection) : undefined;
  if (cached) return cached;

  const dir = path.join(CONTENT_DIR, collection);
  const entries = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter(isContentFile)
        .map((fileName) => readEntry(collection, fileName))
        .filter((p) => !p.draft)
        // Newest first; on equal dates featured first, then by slug, so the
        // order never depends on how the file system lists the directory.
        .sort(
          (a, b) =>
            b.date.getTime() - a.date.getTime() ||
            Number(b.featured) - Number(a.featured) ||
            a.slug.localeCompare(b.slug)
        )
    : [];

  cache.set(collection, entries);
  return entries;
}

const toMeta = (project: Project): ProjectMeta => {
  // Drop the heavy MDX body from list/meta payloads.
  const { body, ...meta } = project;
  void body;
  return meta;
};

function findBySlug(collection: Collection, slug: string): Project | null {
  return load(collection).find((p) => p.slug === slug) ?? null;
}

/**
 * Neighbours in the (newest-first) list. `prev` is the newer entry, `next` the
 * older one. Either can be null at the ends.
 */
function findAdjacent(
  collection: Collection,
  slug: string
): { prev: ProjectMeta | null; next: ProjectMeta | null } {
  const all = load(collection).map(toMeta);
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? all[index - 1] : null,
    next: index < all.length - 1 ? all[index + 1] : null,
  };
}

/** All published projects, newest first (metadata only). */
export function getAllProjects(): ProjectMeta[] {
  return load("projects").map(toMeta);
}

/** Slugs for `generateStaticParams`. */
export function getProjectSlugs(): string[] {
  return load("projects").map((p) => p.slug);
}

/** Full project (incl. MDX body) for the detail page, or null if missing. */
export function getProjectBySlug(slug: string): Project | null {
  return findBySlug("projects", slug);
}

export function getAdjacentProjects(slug: string) {
  return findAdjacent("projects", slug);
}

/** Featured projects for the home page. */
export function getFeaturedProjects(limit = 3): ProjectMeta[] {
  const featured = getAllProjects().filter((p) => p.featured);
  return (featured.length > 0 ? featured : getAllProjects()).slice(0, limit);
}

/**
 * Categories that actually appear in projects, with counts — drives the
 * filter UI. Preserves the canonical order from `CATEGORIES`.
 */
export function getCategoryFacets(): { category: Category; count: number }[] {
  const projects = getAllProjects();
  return CATEGORIES.map((category) => ({
    category,
    count: projects.filter((p) => p.categories.includes(category)).length,
  })).filter((facet) => facet.count > 0);
}

/** All published products, newest first (metadata only). */
export function getAllProducts(): ProjectMeta[] {
  return load("products").map(toMeta);
}

export function getProductSlugs(): string[] {
  return load("products").map((p) => p.slug);
}

export function getProductBySlug(slug: string): Project | null {
  return findBySlug("products", slug);
}

export function getAdjacentProducts(slug: string) {
  return findAdjacent("products", slug);
}
