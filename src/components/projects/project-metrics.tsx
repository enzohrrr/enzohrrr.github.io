import type { ProjectMetric } from "@/content-layer/schema";
import { cn } from "@/lib/utils";

const COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

/** Headline figures under the detail page hero. Rendered only when set. */
export function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  if (metrics.length === 0) return null;

  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border",
        // A lone last cell spans the row on mobile instead of leaving a hole.
        "[&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-span-1",
        COLUMNS[metrics.length] ?? "md:grid-cols-4"
      )}
    >
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col-reverse justify-end bg-card p-6"
        >
          <dt className="mt-1.5 text-sm text-muted-foreground">
            {metric.label}
          </dt>
          <dd className="text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
