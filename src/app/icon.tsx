import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** A terminal prompt: a baby-blue ">" chevron and a blinking cursor block on ink. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 5,
          background: "#0d0d0c",
          borderRadius: 13,
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#5ee0ff", fontFamily: "monospace" }}>&gt;</div>
        <div style={{ display: "flex", width: 9, height: 24, background: "#a8d8f8", borderRadius: 1 }} />
      </div>
    ),
    size,
  );
}
