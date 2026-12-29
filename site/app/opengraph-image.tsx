import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";
import { tokens } from "@/lib/tokens";

export const alt = `${site.name}: ${hero.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview: navy card with the headline and an orange accent. */
export default function OpengraphImage() {
  const { navy, white, orange } = tokens.color;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: navy, color: white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 700 }}>
          {site.name}
          <div style={{ width: 14, height: 14, borderRadius: 7, background: orange }} />
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, maxWidth: 950 }}>{hero.headline}</div>
        <div style={{ fontSize: 30, color: tokens.color["muted-on-navy"] }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
