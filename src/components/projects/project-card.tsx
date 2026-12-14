import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { ProjectMeta } from "@/content-layer/types";

const VISIBLE_CATEGORY_LIMIT = 3;
const COVER_SIZES = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";

function CardCover({
  project,
  isAboveFold,
}: {
  project: ProjectMeta;
  isAboveFold: boolean;
}) {
  if (!project.cover) {
    return (
      <div className="absolute inset-0 grid place-items-center">
        <span className="px-6 text-center font-mono text-sm uppercase tracking-eyebrow text-muted-foreground">
          {project.title}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={project.cover}
      alt=""
      fill
      sizes={COVER_SIZES}
      loading={isAboveFold ? "eager" : "lazy"}
      className="object-cover transition-transform duration-(--duration-zoom) motion-safe:group-hover:scale-105"
    />
  );
}

export function ProjectCard({
  project,
  titleTag: TitleTag = "h3",
  isAboveFold = false,
}: {
  project: ProjectMeta;
  titleTag?: "h2" | "h3";
  isAboveFold?: boolean;
}) {
  const visibleCategories = project.categories.slice(0, VISIBLE_CATEGORY_LIMIT);

  return (
    <Link
      href={project.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition duration-300 hover:border-foreground/20 hover:shadow-lg motion-safe:hover:-translate-y-1"
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <CardCover project={project} isAboveFold={isAboveFold} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {visibleCategories.map((category) => (
            <Badge key={category} variant="secondary" className="font-normal">
              {category}
            </Badge>
          ))}
        </div>

        <TitleTag className="flex items-start justify-between gap-2 text-lg font-semibold tracking-tight">
          <span>{project.title}</span>
          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition duration-300 group-hover:text-foreground motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
        </TitleTag>

        <p className="mt-2 mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-auto flex items-center gap-3 border-t pt-4 text-xs text-muted-foreground">
          <span className="shrink-0 whitespace-nowrap font-mono">
            {project.period ?? project.year}
          </span>
          <span aria-hidden>·</span>
          <span className="min-w-0 truncate">{project.role}</span>
        </div>
      </div>
    </Link>
  );
}
