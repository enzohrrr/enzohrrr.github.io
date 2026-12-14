import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { z } from "zod";

import { getProductBySlug } from "./projects";
import { describeSchemaIssues } from "./validation";

const DOCS_DIRECTORY = path.join(process.cwd(), "content", "docs");
const MDX_EXTENSION = ".mdx";
const IS_PRODUCTION = process.env.NODE_ENV === "production";

const docFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  version: z.string().min(1),
  updated: z.coerce.date(),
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
  slug: string;
  href: string;
  body: string;
};

let cachedDocs: Doc[] | null = null;

function isDocFile(fileName: string): boolean {
  const isHidden = fileName.startsWith("_") || fileName.startsWith(".");

  return fileName.endsWith(MDX_EXTENSION) && !isHidden;
}

function readDoc(fileName: string): Doc {
  const slug = fileName.slice(0, -MDX_EXTENSION.length);
  const { data: rawFrontmatter, content: body } = matter(
    fs.readFileSync(path.join(DOCS_DIRECTORY, fileName), "utf8")
  );

  const parsed = docFrontmatterSchema.safeParse(rawFrontmatter);
  if (!parsed.success) {
    throw new Error(
      `Invalid doc frontmatter in "content/docs/${fileName}":\n${describeSchemaIssues(parsed.error)}`
    );
  }

  if (!getProductBySlug(slug)) {
    throw new Error(
      `"content/docs/${fileName}" has no product: add "content/products/${fileName}".`
    );
  }

  return { ...parsed.data, slug, href: `/products/${slug}/docs`, body };
}

function readAllDocs(): Doc[] {
  if (!fs.existsSync(DOCS_DIRECTORY)) return [];

  return fs
    .readdirSync(DOCS_DIRECTORY)
    .filter(isDocFile)
    .map(readDoc)
    .sort((first, second) => first.title.localeCompare(second.title));
}

export function getAllDocs(): Doc[] {
  if (cachedDocs && IS_PRODUCTION) return cachedDocs;

  cachedDocs = readAllDocs();
  return cachedDocs;
}

export function getDocSlugs(): string[] {
  return getAllDocs().map((doc) => doc.slug);
}

export function getDocBySlug(slug: string): Doc | null {
  return getAllDocs().find((doc) => doc.slug === slug) ?? null;
}
