/**
 * Accent colors as hex, for the places CSS variables cannot reach: Open Graph
 * images and icon files. Keep them in step with `--brand` and `--brand-solid`
 * in app/globals.css.
 */
export const brandColors = {
  /** Dark-theme accent, oklch(0.65 0.18 268). */
  accentOnDark: "#6086fc",
  /** Logo tile, oklch(0.52 0.22 268), as in app/icon.svg. */
  logo: "#3555e5",
} as const;
