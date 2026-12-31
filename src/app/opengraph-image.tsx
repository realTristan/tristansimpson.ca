import { ImageResponse } from "next/og";

export const alt = "Tristan Simpson, full stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 36, color: "#a1a1aa", letterSpacing: 6 }}>
          full stack developer
        </div>
        <div style={{ display: "flex", fontSize: 132, marginTop: 16 }}>
          <span style={{ color: "#2b7fff", marginRight: 16 }}>@</span>realtristan
        </div>
        <div style={{ fontSize: 36, color: "#d4d4d8", marginTop: 24 }}>
          tristansimpson.ca
        </div>
      </div>
    ),
    size,
  );
}
