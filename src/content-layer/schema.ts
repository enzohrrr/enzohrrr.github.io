import { z } from "zod";

export const CATEGORIES = [
  "Unreal Engine",
  "C++",
  "Multiplayer",
  "Networking",
  "Gameplay",
  "Tools",
  "Frameworks",
] as const;

export const categoryEnum = z.enum(CATEGORIES);
export type Category = (typeof CATEGORIES)[number];

const galleryItemSchema = z.object({
  src: z.string().min(1, "gallery image needs a src"),
  alt: z.string().min(1, "gallery image needs alt text (accessibility)"),
  caption: z.string().optional(),
});

const metricSchema = z.object({
  value: z.coerce.string().min(1, "metric needs a value"),
  label: z.string().min(1, "metric needs a label"),
});

const videoItemSchema = z.object({
  src: z.string().min(1, "video needs a src"),
  title: z.string().optional(),
  caption: z.string().optional(),
  poster: z.string().optional(),
});

const linksSchema = z.object({
  github: z.string().url().optional(),
  website: z.string().url().optional(),
  fab: z.string().url().optional(),
  docs: z.string().min(1).optional(),
});

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  date: z.coerce.date(),
  period: z.string().min(1).optional(),
  role: z.string().min(1),
  technologies: z.array(z.string().min(1)).min(1),
  categories: z.array(categoryEnum).min(1),
  tags: z.array(z.string().min(1)).default([]),

  banner: z.string().min(1).optional(),
  thumbnail: z.string().optional(),
  gallery: z.array(galleryItemSchema).default([]),
  videos: z.array(videoItemSchema).default([]),

  metrics: z.array(metricSchema).default([]),
  objectives: z.array(z.string().min(1)).default([]),
  results: z.array(z.string().min(1)).default([]),

  links: linksSchema.default({}),

  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
export type ProjectMetric = z.infer<typeof metricSchema>;
export type ProjectVideo = z.infer<typeof videoItemSchema>;
export type ProjectLinks = z.infer<typeof linksSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
