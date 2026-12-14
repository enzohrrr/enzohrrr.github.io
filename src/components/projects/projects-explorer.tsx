"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import type { Category } from "@/content-layer/schema";
import type { ProjectMeta } from "@/content-layer/types";
import { cn } from "@/lib/utils";

type CategoryFacet = { category: Category; count: number };

function FilterChip({
  isActive,
  count,
  onClick,
  children,
}: {
  isActive: boolean;
  count: number;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={cn(
        "inline-flex items-center rounded-full border px-3.5 py-1.5 text-sm transition-colors active:translate-y-px pointer-coarse:min-h-11",
        isActive
          ? "border-foreground bg-foreground text-background"
          : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
      )}
    >
      {children}
      <span className="ml-1.5 text-xs opacity-70">{count}</span>
    </button>
  );
}

function toggleCategory(
  selectedCategories: Set<Category>,
  category: Category
): Set<Category> {
  const nextCategories = new Set(selectedCategories);

  if (nextCategories.has(category)) nextCategories.delete(category);
  else nextCategories.add(category);

  return nextCategories;
}

export function ProjectsExplorer({
  projects,
  facets,
}: {
  projects: ProjectMeta[];
  facets: CategoryFacet[];
}) {
  const [selectedCategories, setSelectedCategories] = useState<Set<Category>>(
    new Set()
  );

  const [hasChangedFilter, setHasChangedFilter] = useState(false);

  const applyFilter = (nextCategories: Set<Category>) => {
    setHasChangedFilter(true);
    setSelectedCategories(nextCategories);
  };

  const hasNoFilter = selectedCategories.size === 0;
  const visibleProjects = hasNoFilter
    ? projects
    : projects.filter((project) =>
        project.categories.some((category) => selectedCategories.has(category))
      );

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        <FilterChip
          isActive={hasNoFilter}
          count={projects.length}
          onClick={() => applyFilter(new Set())}
        >
          All
        </FilterChip>

        {facets.map(({ category, count }) => (
          <FilterChip
            key={category}
            isActive={selectedCategories.has(category)}
            count={count}
            onClick={() => applyFilter(toggleCategory(selectedCategories, category))}
          >
            {category}
          </FilterChip>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <div
            key={project.slug}
            className={cn(hasChangedFilter && "animate-crossfade stagger-delay")}
            style={{ "--stagger-index": index } as CSSProperties}
          >
            <ProjectCard project={project} titleTag="h2" isAboveFold />
          </div>
        ))}
      </div>

      {visibleProjects.length === 0 && (
        <p className="mt-16 text-center text-muted-foreground">
          No projects match the selected filters.
        </p>
      )}
    </div>
  );
}
