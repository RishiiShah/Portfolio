import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same magnifier-lens "R" as the favicon, scaled up for the home screen. */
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
          background: "#fff",
          borderRadius: 40,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 48,
            height: 20,
            borderRadius: 10,
            background: "#0b3d63",
            right: 26,
            bottom: 30,
            transform: "rotate(45deg)",
          }}
        />
        <div
          style={{
            width: 124,
            height: 124,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            borderWidth: 13,
            borderStyle: "solid",
            borderTopColor: "#4285f4",
            borderRightColor: "#ea4335",
            borderBottomColor: "#34a853",
            borderLeftColor: "#4285f4",
            transform: "rotate(-45deg)",
            marginTop: -10,
            marginLeft: -10,
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "#a8d8f8",
              color: "#0b3d63",
              fontSize: 56,
              fontWeight: 700,
              transform: "rotate(45deg)",
            }}
          >
            R
          </div>
        </div>
      </div>
    ),
    size,
  );
}
