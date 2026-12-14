import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import { CATEGORIES, projectFrontmatterSchema, type Category } from "./schema";
import type {
  AdjacentProjects,
  Collection,
  GalleryImage,
  Project,
  ProjectMeta,
} from "./types";
import { describeSchemaIssues } from "./validation";

const CONTENT_DIRECTORY = path.join(process.cwd(), "content");
const PUBLIC_DIRECTORY = path.join(process.cwd(), "public");
const MDX_EXTENSION = ".mdx";
const GALLERY_THUMBNAIL_SUFFIX = "-thumb";
const IS_PRODUCTION = process.env.NODE_ENV === "production";

const entriesByCollection = new Map<Collection, Project[]>();

function isContentFile(fileName: string): boolean {
  const isHidden = fileName.startsWith("_") || fileName.startsWith(".");

  return fileName.endsWith(MDX_EXTENSION) && !isHidden;
}

function resolveGalleryThumbnail(imagePath: string): string {
  const { dir, name, ext } = path.posix.parse(imagePath);
  const thumbnailPath = `${dir}/${name}${GALLERY_THUMBNAIL_SUFFIX}${ext}`;
  const hasThumbnail = fs.existsSync(path.join(PUBLIC_DIRECTORY, thumbnailPath));

  return hasThumbnail ? thumbnailPath : imagePath;
}

function readEntry(collection: Collection, fileName: string): Project {
  const slug = fileName.slice(0, -MDX_EXTENSION.length);
  const filePath = path.join(CONTENT_DIRECTORY, collection, fileName);
  const { data: rawFrontmatter, content: body } = matter(
    fs.readFileSync(filePath, "utf8")
  );

  const parsed = projectFrontmatterSchema.safeParse(rawFrontmatter);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in "content/${collection}/${fileName}":\n${describeSchemaIssues(parsed.error)}`
    );
  }

  const frontmatter = parsed.data;
  const gallery: GalleryImage[] = frontmatter.gallery.map((image) => ({
    ...image,
    thumbnail: resolveGalleryThumbnail(image.src),
  }));

  return {
    ...frontmatter,
    gallery,
    slug,
    collection,
    href: `/${collection}/${slug}`,
    body,
    cover: frontmatter.thumbnail ?? frontmatter.banner,
    year: frontmatter.date.getFullYear(),
  };
}

function compareNewestFirst(first: Project, second: Project): number {
  return (
    second.date.getTime() - first.date.getTime() ||
    Number(second.featured) - Number(first.featured) ||
    first.slug.localeCompare(second.slug)
  );
}

function readCollection(collection: Collection): Project[] {
  const directory = path.join(CONTENT_DIRECTORY, collection);
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter(isContentFile)
    .map((fileName) => readEntry(collection, fileName))
    .filter((entry) => !entry.draft)
    .sort(compareNewestFirst);
}

function loadCollection(collection: Collection): Project[] {
  const cachedEntries = entriesByCollection.get(collection);
  if (cachedEntries && IS_PRODUCTION) return cachedEntries;

  const entries = readCollection(collection);
  entriesByCollection.set(collection, entries);

  return entries;
}

function toMeta(project: Project): ProjectMeta {
  const meta: ProjectMeta & { body?: string } = { ...project };
  delete meta.body;

  return meta;
}

function findBySlug(collection: Collection, slug: string): Project | null {
  return loadCollection(collection).find((entry) => entry.slug === slug) ?? null;
}

function findAdjacent(collection: Collection, slug: string): AdjacentProjects {
  const entries = loadCollection(collection).map(toMeta);
  const index = entries.findIndex((entry) => entry.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: entries[index - 1] ?? null,
    next: entries[index + 1] ?? null,
  };
}

export function getAllProjects(): ProjectMeta[] {
  return loadCollection("projects").map(toMeta);
}

export function getProjectSlugs(): string[] {
  return loadCollection("projects").map((project) => project.slug);
}

export function getProjectBySlug(slug: string): Project | null {
  return findBySlug("projects", slug);
}

export function getAdjacentProjects(slug: string): AdjacentProjects {
  return findAdjacent("projects", slug);
}

export function getFeaturedProjects(limit: number): ProjectMeta[] {
  const projects = getAllProjects();
  const featuredProjects = projects.filter((project) => project.featured);
  const showcasedProjects = featuredProjects.length > 0 ? featuredProjects : projects;

  return showcasedProjects.slice(0, limit);
}

export function getCategoryFacets(): { category: Category; count: number }[] {
  const projects = getAllProjects();

  return CATEGORIES.map((category) => ({
    category,
    count: projects.filter((project) => project.categories.includes(category))
      .length,
  })).filter((facet) => facet.count > 0);
}

export function getAllProducts(): ProjectMeta[] {
  return loadCollection("products").map(toMeta);
}

export function getProductSlugs(): string[] {
  return loadCollection("products").map((product) => product.slug);
}

export function getProductBySlug(slug: string): Project | null {
  return findBySlug("products", slug);
}

export function getAdjacentProducts(slug: string): AdjacentProjects {
  return findAdjacent("products", slug);
}
