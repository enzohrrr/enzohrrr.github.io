"use client";

import { ArrowUp } from "lucide-react";

import { useIsScrolledPast } from "@/hooks/use-is-scrolled-past";
import { cn } from "@/lib/utils";

function scrollToTop() {
  window.scrollTo({ top: 0 });
}

export function BackToTop() {
  const { sentinelRef, isScrolledPast } = useIsScrolledPast<HTMLSpanElement>();

  return (
    <>
      <span
        ref={sentinelRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-150 w-px"
      />

      <button
        type="button"
        aria-label="Back to top"
        inert={!isScrolledPast}
        onClick={scrollToTop}
        className={cn(
          "group fixed bottom-6 right-6 z-(--z-floating) flex size-11 items-center justify-center rounded-full border bg-background/80 text-foreground shadow-lg backdrop-blur transition hover:bg-muted",
          isScrolledPast ? "scale-100 opacity-100" : "scale-90 opacity-0"
        )}
      >
        <ArrowUp className="size-5 transition-transform motion-safe:group-hover:-translate-y-0.5" />
      </button>
    </>
  );
}
