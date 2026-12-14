import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

const ABOUT_FILE = path.join(process.cwd(), "content", "about.mdx");

export function getAboutBody(): string {
  if (!fs.existsSync(ABOUT_FILE)) return "";

  return matter(fs.readFileSync(ABOUT_FILE, "utf8")).content;
}
