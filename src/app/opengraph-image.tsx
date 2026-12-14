import { ImageResponse } from "next/og";

import { OgMark } from "@/components/seo/og-mark";
import { BRAND_COLORS } from "@/lib/brand";
import { SITE } from "@/data/site";

export const dynamic = "force-static";
export const alt = `${SITE.name} — ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
            {SITE.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.03em" }}>
            {SITE.name}
          </div>
          <div style={{ marginTop: 12, fontSize: 40, color: BRAND_COLORS.accentOnDark }}>
            {SITE.role}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              color: "#a1a1aa",
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            {SITE.tagline}
          </div>
        </div>
      </div>
    ),
    size
  );
}
