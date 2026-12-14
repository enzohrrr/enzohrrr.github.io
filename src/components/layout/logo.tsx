import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** The E and H sharing one bar, on a 32-unit grid so small sizes stay sharp. */
export const LOGO_GLYPH_PATH = "M7 7H17V11H11V14H21V7H25V25H21V18H11V21H17V25H7Z";

/** The site mark: the EH monogram on a rounded tile (same as app/icon.svg). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("size-7 shrink-0", className)}
    >
      <rect width="32" height="32" rx="7" fill="var(--brand-solid)" />
      <path d={LOGO_GLYPH_PATH} fill="#fff" />
    </svg>
  );
}

/** Mark + name, used in the header, footer and mobile menu. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight">
        {siteConfig.name}
      </span>
    </span>
  );
}
