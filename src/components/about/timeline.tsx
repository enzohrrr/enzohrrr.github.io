import type { TimelineEntry } from "@/data/career";

export function Timeline({
  title,
  entries,
}: {
  title: string;
  entries: TimelineEntry[];
}) {
  if (entries.length === 0) return null;

  return (
    <section>
      <h2 className="section-title">{title}</h2>
      <ol className="mt-6 space-y-8 border-l pl-6">
        {entries.map((entry) => (
          <li key={`${entry.period}-${entry.title}`} className="relative">
            <span className="absolute -left-6 top-1.5 size-2.5 -translate-x-1/2 rounded-full border-2 border-brand bg-background" />
            <p className="font-mono text-xs uppercase tracking-wider text-brand">
              {entry.period}
            </p>
            <h3 className="mt-1.5 font-semibold tracking-tight">{entry.title}</h3>
            <p className="text-sm text-muted-foreground">{entry.organization}</p>
            {entry.detail && (
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {entry.detail}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
