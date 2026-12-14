"use client";

import type { CSSProperties, ReactNode } from "react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} data-in-view={isInView} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
  index,
}: {
  children: ReactNode;
  className?: string;
  index: number;
}) {
  const style = { "--stagger-index": index } as CSSProperties;

  return (
    <div className={cn("stagger-item", className)} style={style}>
      {children}
    </div>
  );
}
