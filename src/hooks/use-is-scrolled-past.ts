"use client";

import { useEffect, useRef, useState } from "react";

export function useIsScrolledPast<SentinelType extends Element>() {
  const sentinelRef = useRef<SentinelType>(null);
  const [isScrolledPast, setIsScrolledPast] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) =>
      setIsScrolledPast(!entry.isIntersecting)
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return { sentinelRef, isScrolledPast };
}
