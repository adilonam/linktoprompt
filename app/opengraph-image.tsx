import { ImageResponse } from "next/og";

export const alt =
  "LinkToPrompt — Turn any website into an AI prompt + screenshot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "64px",
          background: "linear-gradient(135deg, #1D1A49 0%, #2447A8 48%, #3880F4 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 999,
                background: "white",
              }}
            />
          </div>
          LinkToPrompt
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>
            Turn any website into an AI prompt + screenshot
          </div>
          <div style={{ fontSize: 28, opacity: 0.9, maxWidth: 860 }}>
            Rebuild · Copy design · Page as context · Custom
          </div>
        </div>
        <div style={{ fontSize: 24, opacity: 0.85 }}>linktoprompt.com</div>
      </div>
    ),
    { ...size }
  );
}
