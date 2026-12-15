import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/**
 * A magnifier whose lens is the baby-blue "R" avatar, rimmed in the Google
 * colours, with a navy handle. Ties the "R" to the search-page theme.
 */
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
          background: "#fff",
          position: "relative",
        }}
      >
        {/* handle */}
        <div
          style={{
            position: "absolute",
            width: 18,
            height: 8,
            borderRadius: 4,
            background: "#0b3d63",
            right: 7,
            bottom: 10,
            transform: "rotate(45deg)",
          }}
        />
        {/* colour rim */}
        <div
          style={{
            width: 46,
            height: 46,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            borderWidth: 5,
            borderStyle: "solid",
            borderTopColor: "#4285f4",
            borderRightColor: "#ea4335",
            borderBottomColor: "#34a853",
            borderLeftColor: "#4285f4",
            transform: "rotate(-45deg)",
            marginTop: -4,
            marginLeft: -4,
          }}
        >
          {/* lens */}
          <div
            style={{
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "#a8d8f8",
              color: "#0b3d63",
              fontSize: 22,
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
