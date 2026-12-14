"use client";

import type { CSSProperties } from "react";

import { Reveal } from "@/components/motion";
import type { TimelineEntry } from "@/data/career";
import { useInView } from "@/hooks/use-in-view";

export function Timeline({
  title,
  entries,
}: {
  title: string;
  entries: TimelineEntry[];
}) {
  const { ref, isInView } = useInView<HTMLOListElement>();

  if (entries.length === 0) return null;

  return (
    <section>
      <Reveal>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      <ol
        ref={ref}
        data-in-view={isInView}
        className="timeline relative mt-6 space-y-8 pl-6"
      >
        {entries.map((entry, index) => (
          <li
            key={`${entry.period}-${entry.title}`}
            className="stagger-item relative"
            style={{ "--stagger-index": index } as CSSProperties}
          >
            <span className="timeline-dot absolute -left-6 top-1.5 size-2.5 -translate-x-1/2 rounded-full border-2 border-brand bg-background" />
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
