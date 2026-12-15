import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** The "R" avatar: baby-blue disc, navy letter. Matches the header avatar. */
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
          background: "#a8d8f8",
          color: "#0b3d63",
          fontSize: 22,
          fontWeight: 700,
          borderRadius: 7,
        }}
      >
        R
      </div>
    ),
    size,
  );
}
