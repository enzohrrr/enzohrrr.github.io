import { LOGO_GLYPH_PATH } from "@/components/layout/logo";
import { brandColors } from "@/lib/brand";

/** The logo mark for Open Graph images (rendered by next/og as inline SVG). */
export function OgMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="7" fill={brandColors.logo} />
      <path d={LOGO_GLYPH_PATH} fill="#fff" />
    </svg>
  );
}
