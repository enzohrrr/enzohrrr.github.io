import { slugify } from "@/lib/utils";

export type Heading = { id: string; text: string };

const CODE_FENCE = "```";
const SECTION_HEADING_PATTERN = /^##\s+(.+?)\s*$/;
const INLINE_MARKDOWN_PATTERN = /\*\*|`/g;

export function extractHeadings(body: string): Heading[] {
  const headings: Heading[] = [];
  let isInsideCodeFence = false;

  for (const line of body.split("\n")) {
    if (line.trimStart().startsWith(CODE_FENCE)) {
      isInsideCodeFence = !isInsideCodeFence;
      continue;
    }

    if (isInsideCodeFence) continue;

    const match = SECTION_HEADING_PATTERN.exec(line);
    if (!match) continue;

    const text = match[1].replace(INLINE_MARKDOWN_PATTERN, "").trim();
    headings.push({ id: slugify(text), text });
  }

  return headings;
}
