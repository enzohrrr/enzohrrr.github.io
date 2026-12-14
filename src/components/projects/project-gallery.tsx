"use client";

import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";

import { GalleryThumbnails } from "@/components/projects/gallery-thumbnails";
import type { GalleryImage } from "@/content-layer/types";
import { cn } from "@/lib/utils";

const MAIN_IMAGE_SIZES = "(max-width: 1024px) 100vw, 1152px";

const GalleryLightbox = dynamic(
  () =>
    import("@/components/projects/gallery-lightbox").then(
      (module) => module.GalleryLightbox
    ),
  { ssr: false }
);

function ImageArrow({
  direction,
  isDisabled,
  onClick,
}: {
  direction: "previous" | "next";
  isDisabled: boolean;
  onClick: () => void;
}) {
  const isPrevious = direction === "previous";
  const Icon = isPrevious ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      aria-label={isPrevious ? "Previous image" : "Next image"}
      className={cn(
        "absolute top-1/2 z-(--z-raised) flex size-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background/70 text-foreground opacity-0 backdrop-blur transition hover:bg-background focus-visible:opacity-100 disabled:hidden group-hover:opacity-100 pointer-coarse:opacity-100",
        isPrevious ? "left-3" : "right-3"
      )}
    >
      <Icon className="size-5" />
    </button>
  );
}

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [hasOpenedLightbox, setHasOpenedLightbox] = useState(false);
  const [hasChangedImage, setHasChangedImage] = useState(false);

  if (images.length === 0) return null;

  const activeImage = images[activeIndex];
  const lastIndex = images.length - 1;
  const hasMultipleImages = images.length > 1;

  const showImage = (index: number) => {
    setHasChangedImage(true);
    setActiveIndex(index);
  };

  const showPreviousImage = () => showImage(Math.max(0, activeIndex - 1));
  const showNextImage = () => showImage(Math.min(lastIndex, activeIndex + 1));

  const openLightbox = () => {
    setHasOpenedLightbox(true);
    setIsLightboxOpen(true);
  };

  return (
    <section>
      <h2 className="section-title">Gallery</h2>

      <div className="group relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border bg-muted">
        <Image
          key={activeImage.src}
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          preload={activeIndex === 0}
          sizes={MAIN_IMAGE_SIZES}
          className={cn("object-cover", hasChangedImage && "animate-crossfade")}
        />

        <button
          type="button"
          onClick={openLightbox}
          aria-label={`View fullscreen: ${activeImage.alt}`}
          className="absolute inset-0 -outline-offset-2"
        />

        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-background/70 px-2.5 py-1.5 text-xs font-medium text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          <Maximize2 className="size-3.5" />
          View fullscreen
        </span>

        {hasMultipleImages && (
          <>
            <ImageArrow
              direction="previous"
              isDisabled={activeIndex === 0}
              onClick={showPreviousImage}
            />
            <ImageArrow
              direction="next"
              isDisabled={activeIndex === lastIndex}
              onClick={showNextImage}
            />
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-background/70 px-2 py-1 font-mono text-xs text-foreground backdrop-blur">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMultipleImages && (
        <GalleryThumbnails
          images={images}
          activeIndex={activeIndex}
          onSelect={showImage}
        />
      )}

      {hasOpenedLightbox && (
        <GalleryLightbox
          images={images}
          isOpen={isLightboxOpen}
          activeIndex={activeIndex}
          onClose={() => setIsLightboxOpen(false)}
          onIndexChange={showImage}
        />
      )}
    </section>
  );
}
