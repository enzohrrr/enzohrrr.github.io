"use client";

import type { CSSProperties, ReactNode } from "react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const style = { "--reveal-delay": `${delayMs}ms` } as CSSProperties;

  return (
    <div
      ref={ref}
      data-in-view={isInView}
      className={cn("reveal", className)}
      style={style}
    >
      {children}
    </div>
  );
}
