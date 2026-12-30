import { ImageResponse } from "next/og";

export const alt = "Wojciech Wnek – Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        color: "#eceefc",
        backgroundColor: "#10122e",
      }}
    >
      <div style={{ fontSize: 96, letterSpacing: -3 }}>Wojciech Wnek</div>
      <div style={{ marginTop: 16, fontSize: 48, color: "#7673ff" }}>Frontend Developer</div>
    </div>,
    size,
  );
}
