import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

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
          background: "#a8d8f8",
          color: "#0b3d63",
          fontSize: 120,
          fontWeight: 700,
          borderRadius: 40,
        }}
      >
        R
      </div>
    ),
    size,
  );
}
