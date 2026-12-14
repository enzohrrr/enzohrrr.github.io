import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  lead,
  className,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header className={cn("max-w-2xl", className)}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h1>
      {lead && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
