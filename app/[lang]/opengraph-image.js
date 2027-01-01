import { ImageResponse } from "next/og";
import { person, hero } from "@/content/site";
import { linesToText } from "@/components/shared/lines";

export const alt = `${person.name.en} — ${person.role.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// English only: the OG renderer has no Bangla font loaded. Colors mirror the CSS tokens.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#050505",
          backgroundImage:
            "radial-gradient(ellipse 55% 60% at 62% 118%, rgba(16,185,129,0.55), rgba(6,78,59,0.5) 45%, rgba(5,5,5,0) 75%)",
          color: "#ecedea",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#9a9b97", letterSpacing: 2 }}>
          <span>{hero.role.en.toUpperCase()}</span>
          <span>{person.email}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {hero.name.en.map((segs, i) => (
            <div key={i} style={{ fontSize: 120, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
              {linesToText([segs])}
            </div>
          ))}
          <div style={{ marginTop: 36, fontSize: 30, color: "#9a9b97" }}>{hero.status.en}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
