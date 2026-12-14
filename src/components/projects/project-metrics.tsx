import type { ProjectMetric } from "@/content-layer/schema";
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
  if (metrics.length === 0) return null;

  const columnClass = COLUMN_CLASS_BY_COUNT[metrics.length] ?? DEFAULT_COLUMN_CLASS;

  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border",
        LONE_LAST_CELL_SPAN,
        columnClass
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
