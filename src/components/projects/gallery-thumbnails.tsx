"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";

import type { GalleryImage } from "@/content-layer/types";
import { cn } from "@/lib/utils";

const STRIP_SCROLL_RATIO = 0.8;
const FULLY_VISIBLE_RATIO = 0.95;
const THUMBNAIL_SIZES = "208px";

function useStripOverflow(stripRef: RefObject<HTMLDivElement | null>) {
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  useEffect(() => {
    const strip = stripRef.current;
    const firstThumbnail = strip?.firstElementChild;
    const lastThumbnail = strip?.lastElementChild;
    if (!strip || !firstThumbnail || !lastThumbnail) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const isClipped = entry.intersectionRatio < FULLY_VISIBLE_RATIO;

          if (entry.target === firstThumbnail) setCanScrollBack(isClipped);
          if (entry.target === lastThumbnail) setCanScrollForward(isClipped);
        }
      },
      { root: strip, threshold: FULLY_VISIBLE_RATIO }
    );

    observer.observe(firstThumbnail);
    observer.observe(lastThumbnail);
    return () => observer.disconnect();
  }, [stripRef]);

  return { canScrollBack, canScrollForward };
}

function centerThumbnailInStrip(strip: HTMLDivElement, thumbnail: HTMLElement) {
  const centeredOffset =
    thumbnail.offsetLeft - (strip.clientWidth - thumbnail.clientWidth) / 2;

  strip.scrollTo({ left: centeredOffset });
}

function StripArrow({
  direction,
  onClick,
}: {
  direction: "back" | "forward";
  onClick: () => void;
}) {
  const isBack = direction === "back";
  const Icon = isBack ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isBack ? "Scroll thumbnails left" : "Scroll thumbnails right"}
      className={cn(
        "absolute top-1/2 z-(--z-raised) flex size-8 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 text-foreground shadow-md backdrop-blur transition-colors hover:bg-background pointer-coarse:size-11",
        isBack ? "left-1" : "right-1"
      )}
    >
      <Icon className="size-4" />
    </button>
  );
}

export function GalleryThumbnails({
  images,
  activeIndex,
  onSelect,
}: {
  images: GalleryImage[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const { canScrollBack, canScrollForward } = useStripOverflow(stripRef);

  useEffect(() => {
    const strip = stripRef.current;
    const activeThumbnail = strip?.children[activeIndex];
    if (!strip || !(activeThumbnail instanceof HTMLElement)) return;

    centerThumbnailInStrip(strip, activeThumbnail);
  }, [activeIndex]);

  const scrollStrip = (direction: -1 | 1) => {
    const strip = stripRef.current;
    if (!strip) return;

    strip.scrollBy({ left: direction * strip.clientWidth * STRIP_SCROLL_RATIO });
  };

  return (
    <div className="relative mt-3">
      <div
        ref={stripRef}
        className="relative flex gap-3 scrollbar-hidden overflow-x-auto motion-safe:scroll-smooth"
      >
        {images.map((image, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={image.src}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "relative aspect-video max-w-52 shrink-0 grow basis-28 overflow-hidden rounded-lg border-2 transition",
                isActive
                  ? "border-brand"
                  : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <Image
                src={image.thumbnail}
                alt=""
                fill
                sizes={THUMBNAIL_SIZES}
                className="object-cover"
              />
            </button>
          );
        })}
      </div>

      {canScrollBack && (
        <StripArrow direction="back" onClick={() => scrollStrip(-1)} />
      )}
      {canScrollForward && (
        <StripArrow direction="forward" onClick={() => scrollStrip(1)} />
      )}
    </div>
  );
}
