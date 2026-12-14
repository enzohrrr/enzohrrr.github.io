import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

export function RiseIn({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const style: CSSProperties = { animationDelay: `${delayMs}ms` };

  return (
    <div className={cn("animate-rise", className)} style={style}>
      {children}
    </div>
  );
}
