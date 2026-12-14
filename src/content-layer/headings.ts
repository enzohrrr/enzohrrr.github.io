import { slugify } from "@/lib/utils";

export type Heading = { id: string; text: string };

/** Extract `##` (h2) headings from an MDX body for a table of contents. */
export function extractHeadings(body: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^##\s+(.+?)\s*$/.exec(line);
    if (match) {
      const text = match[1].replace(/\*\*/g, "").replace(/`/g, "").trim();
      headings.push({ id: slugify(text), text });
    }
  }
  return headings;
}
