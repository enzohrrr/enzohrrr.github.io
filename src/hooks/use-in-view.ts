"use client";

import { useEffect, useRef, useState } from "react";

const IN_VIEW_ROOT_MARGIN = "0px 0px -10% 0px";

export function useInView<ElementType extends Element>() {
  const ref = useRef<ElementType>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setIsInView(true);
        observer.disconnect();
      },
      { rootMargin: IN_VIEW_ROOT_MARGIN }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
}
