"use client";

import type { CSSProperties } from "react";

import { RollingNumber } from "@/components/motion";
import type { ProjectMetric } from "@/content-layer/schema";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const DEFAULT_COLUMN_CLASS = "md:grid-cols-4";

const COLUMN_CLASS_BY_COUNT: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: DEFAULT_COLUMN_CLASS,
};

const LONE_LAST_CELL_SPAN =
  "[&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-span-1";

export function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  const { ref, isInView } = useInView<HTMLDListElement>();

  if (metrics.length === 0) return null;

  const columnClass = COLUMN_CLASS_BY_COUNT[metrics.length] ?? DEFAULT_COLUMN_CLASS;

  return (
    <dl
      ref={ref}
      data-in-view={isInView}
      className={cn(
        "reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border",
        LONE_LAST_CELL_SPAN,
        columnClass
      )}
    >
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          className="flex flex-col-reverse justify-end bg-card p-6"
          style={{ "--stagger-index": index } as CSSProperties}
        >
          <dt className="mt-1.5 text-sm text-muted-foreground">
            {metric.label}
          </dt>
          <dd className="flex text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">
            <RollingNumber value={metric.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
