import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same terminal-prompt mark as the favicon, scaled up for the home screen. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          background: "#0d0d0c",
          borderRadius: 40,
        }}
      >
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, color: "#5ee0ff", fontFamily: "monospace" }}>&gt;</div>
        <div style={{ display: "flex", width: 24, height: 66, background: "#a8d8f8", borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
