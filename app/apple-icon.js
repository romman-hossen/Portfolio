import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Colors mirror tokens --color-bg / --color-fg / --color-accent (ImageResponse can't read CSS vars).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 34,
          background: "#050505",
          color: "#ecedea",
          fontSize: 104,
          fontWeight: 800,
          letterSpacing: -6,
        }}
      >
        rh<span style={{ color: "#10b981" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
