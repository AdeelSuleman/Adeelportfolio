import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Adeel Suleman | Front-End Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0B0D19",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "6px", background: "linear-gradient(to right, #d68c45, #f60100)" }} />
        <div style={{ fontSize: 72, fontWeight: 900, color: "white", letterSpacing: "-2px" }}>
          Adeel Suleman
        </div>
        <div style={{ fontSize: 28, color: "#d68c45", marginTop: 16, fontWeight: 600 }}>
          Front-End Developer & CRM Expert
        </div>
        <div style={{ fontSize: 20, color: "#aaa6c3", marginTop: 12 }}>
          React.js · Next.js · Tailwind CSS · GoHighLevel
        </div>
        <div style={{ position: "absolute", bottom: 32, fontSize: 16, color: "#666" }}>
          adeelsuleman.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
