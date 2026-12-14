import { ImageResponse } from "next/og";

import { OgMark } from "@/components/seo/og-mark";
import type { ProjectMeta } from "@/content-layer/types";
import { BRAND_COLORS } from "@/lib/brand";
import { SITE } from "@/data/site";

export function renderProjectOgImage(
  project: ProjectMeta | null,
  fallbackTitle: string
) {
  const title = project?.title ?? fallbackTitle;
  const categories = project?.categories.join("  ·  ") ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#141417",
          padding: "80px",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <OgMark size={56} />
          <div
            style={{
              display: "flex",
              marginLeft: 20,
              fontSize: 28,
              color: BRAND_COLORS.accentOnDark,
            }}
          >
            {SITE.name}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {categories && (
            <div style={{ marginTop: 28, fontSize: 30, color: "#a1a1aa" }}>
              {categories}
            </div>
          )}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
