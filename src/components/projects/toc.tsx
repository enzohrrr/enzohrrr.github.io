"use client";

import { useEffect, useState } from "react";

import type { Heading } from "@/content-layer/headings";
import { cn } from "@/lib/utils";

const MINIMUM_HEADING_COUNT = 2;
const ACTIVE_ZONE_ROOT_MARGIN = "-25% 0px -65% 0px";

function useActiveHeadingId(headings: Heading[]): string {
  const [activeHeadingId, setActiveHeadingId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHeadingId(entry.target.id);
        }
      },
      { rootMargin: ACTIVE_ZONE_ROOT_MARGIN }
    );

    for (const { id } of headings) {
      const headingElement = document.getElementById(id);
      if (headingElement) observer.observe(headingElement);
    }

    return () => observer.disconnect();
  }, [headings]);

  return activeHeadingId;
}

export function Toc({ headings }: { headings: Heading[] }) {
  const activeHeadingId = useActiveHeadingId(headings);

  if (headings.length < MINIMUM_HEADING_COUNT) return null;

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <p className="section-label">On this page</p>
      <ul className="mt-4 space-y-2.5 border-l">
        {headings.map((heading) => {
          const isActive = heading.id === activeHeadingId;

          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 pl-4 text-sm transition-colors",
                  isActive
                    ? "border-brand text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
