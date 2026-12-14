"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import type { GalleryImage } from "@/content-layer/types";

const LIGHTBOX_STYLES = {
  container: { backgroundColor: "var(--lightbox-backdrop)" },
};

export function GalleryLightbox({
  images,
  isOpen,
  activeIndex,
  onClose,
  onIndexChange,
}: {
  images: GalleryImage[];
  isOpen: boolean;
  activeIndex: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const slides = images.map(({ src, alt }) => ({ src, alt }));

  return (
    <Lightbox
      open={isOpen}
      close={onClose}
      index={activeIndex}
      on={{ view: ({ index }) => onIndexChange(index) }}
      slides={slides}
      controller={{ closeOnBackdropClick: true }}
      styles={LIGHTBOX_STYLES}
    />
  );
}
