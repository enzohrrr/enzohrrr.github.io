import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion";
import type { AdjacentProjects, ProjectMeta } from "@/content-layer/types";
import { cn } from "@/lib/utils";

function AdjacentLink({
  project,
  direction,
}: {
  project: ProjectMeta;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";

  return (
    <Link
      href={project.href}
      className={cn(
        "group rounded-xl border p-5 transition-colors hover:border-foreground/20 hover:bg-card",
        isNext && "text-right sm:col-start-2"
      )}
    >
      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
        {!isNext && (
          <ArrowLeft className="size-3.5 transition-transform motion-safe:group-hover:-translate-x-0.5" />
        )}
        {isNext ? "Next" : "Previous"}
        {isNext && (
          <ArrowRight className="size-3.5 transition-transform motion-safe:group-hover:translate-x-0.5" />
        )}
      </span>
      <p className="mt-1.5 font-semibold tracking-tight">{project.title}</p>
    </Link>
  );
}

export function ProjectNav({
  adjacentProjects,
}: {
  adjacentProjects: AdjacentProjects;
}) {
  const { previous, next } = adjacentProjects;
  const collection = (previous ?? next)?.collection;
  if (!collection) return null;

  return (
    <Reveal className="mt-16">
      <nav
        aria-label={`More ${collection}`}
        className="grid grid-cols-1 gap-4 border-t pt-8 sm:grid-cols-2"
      >
        {previous && <AdjacentLink project={previous} direction="previous" />}
        {next && <AdjacentLink project={next} direction="next" />}
      </nav>
    </Reveal>
  );
}
