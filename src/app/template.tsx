"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { cn } from "@/lib/utils";

let hasRenderedFirstPage = false;

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isClientNavigation = hasRenderedFirstPage;

  useEffect(() => {
    hasRenderedFirstPage = true;
  }, []);

  return (
    <div key={pathname} className={cn(isClientNavigation && "animate-page-in")}>
      {children}
    </div>
  );
}
