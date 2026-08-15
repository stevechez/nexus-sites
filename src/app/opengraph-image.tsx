import { ImageResponse } from "next/og";

export const alt = "Studio — Digital Products & AI Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "Your business deserves a better digital presence.";

async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600&text=${encodeURIComponent(HEADLINE)}`;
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
          backgroundColor: "#0B0C0E",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "0.1em",
            color: "#F5F4F1",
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
              color: "#F4A73D",
              marginBottom: 28,
            }}
          >
            Digital + AI Studio
          </div>
          <div
            style={{
              fontFamily: fontData ? "Space Grotesk" : "sans-serif",
              fontWeight: 600,
              fontSize: 60,
              lineHeight: 1.08,
              color: "#F5F4F1",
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
        ? [{ name: "Space Grotesk", data: fontData, style: "normal", weight: 600 }]
        : undefined,
    },
  );
}
