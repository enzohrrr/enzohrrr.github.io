import type { CSSProperties } from "react";

const CELL_SIZE = 72;
const CELLS_PER_ACCENT = 3;
const GRID_PERIOD = CELL_SIZE * CELLS_PER_ACCENT;
const CELL_CENTER = CELL_SIZE / 2;
const ACCENT_CENTER = GRID_PERIOD / 2;
const ACCENT_ARM_LENGTH = 6;

const CELL_PATTERN_ID = "hero-grid-cell";
const ACCENT_PATTERN_ID = "hero-grid-accent";

const EDGE_FADE_MASK =
  "radial-gradient(115% 90% at 50% 0%, #000 35%, transparent 78%)";

const ACCENT_CROSS_PATH = [
  `M${ACCENT_CENTER} ${ACCENT_CENTER - ACCENT_ARM_LENGTH}v${ACCENT_ARM_LENGTH * 2}`,
  `M${ACCENT_CENTER - ACCENT_ARM_LENGTH} ${ACCENT_CENTER}h${ACCENT_ARM_LENGTH * 2}`,
].join("");

export function HeroGrid() {
  const maskStyle: CSSProperties = {
    maskImage: EDGE_FADE_MASK,
    WebkitMaskImage: EDGE_FADE_MASK,
  };

  const driftStyle = {
    "--hero-grid-period": `${GRID_PERIOD}px`,
    height: `calc(100% + ${GRID_PERIOD}px)`,
  } as CSSProperties;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-(--z-backdrop-far) overflow-hidden"
      style={maskStyle}
    >
      <svg
        className="hero-grid-drift absolute inset-x-0 top-0 w-full"
        style={driftStyle}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={CELL_PATTERN_ID}
            width={CELL_SIZE}
            height={CELL_SIZE}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M${CELL_SIZE} 0H0V${CELL_SIZE}`}
              fill="none"
              stroke="var(--foreground)"
              strokeOpacity="0.1"
              strokeWidth="1"
              strokeDasharray="2 7"
            />
            <circle
              cx={CELL_CENTER}
              cy={CELL_CENTER}
              r="1.2"
              fill="var(--foreground)"
              fillOpacity="0.16"
            />
          </pattern>

          <pattern
            id={ACCENT_PATTERN_ID}
            width={GRID_PERIOD}
            height={GRID_PERIOD}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={ACCENT_CROSS_PATH}
              stroke="var(--brand)"
              strokeOpacity="0.55"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill={`url(#${CELL_PATTERN_ID})`} />
        <rect width="100%" height="100%" fill={`url(#${ACCENT_PATTERN_ID})`} />
      </svg>
    </div>
  );
}
