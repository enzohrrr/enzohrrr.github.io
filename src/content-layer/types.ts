import type { GalleryItem, ProjectFrontmatter } from "./schema";

export type Collection = "projects" | "products";

export type GalleryImage = GalleryItem & {
  thumbnail: string;
};

export interface ProjectMeta extends Omit<ProjectFrontmatter, "gallery"> {
  slug: string;
  collection: Collection;
  href: string;
  cover?: string;
  year: number;
  gallery: GalleryImage[];
}

export interface Project extends ProjectMeta {
  body: string;
}

export type AdjacentProjects = {
  previous: ProjectMeta | null;
  next: ProjectMeta | null;
};
