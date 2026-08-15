import { ImageResponse } from "next/og";

export const alt = "Studio — Digital Products & AI Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "Your business deserves a better digital presence.";

async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=DM+Serif+Display&text=${encodeURIComponent(HEADLINE)}`;
    const css = await fetch(cssUrl).then((res) => res.text());
    const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
    if (!match) return null;
    const fontResponse = await fetch(match[1]);
    return fontResponse.ok ? await fontResponse.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const fontData = await loadDisplayFont();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f4f1eb",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "0.1em",
            color: "#171717",
          }}
        >
          STUDIO
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "#b95d36",
              marginBottom: 28,
            }}
          >
            Digital + AI Studio
          </div>
          <div
            style={{
              fontFamily: fontData ? "DM Serif Display" : "serif",
              fontSize: 64,
              lineHeight: 1.05,
              color: "#171717",
              maxWidth: 920,
            }}
          >
            {HEADLINE}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fontData
        ? [{ name: "DM Serif Display", data: fontData, style: "normal", weight: 400 }]
        : undefined,
    },
  );
}
