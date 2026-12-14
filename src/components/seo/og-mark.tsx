import { LOGO_GLYPH_PATH } from "@/components/layout/logo";
import { BRAND_COLORS } from "@/lib/brand";

export function OgMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="7" fill={BRAND_COLORS.logo} />
      <path d={LOGO_GLYPH_PATH} fill="#fff" />
    </svg>
  );
}
