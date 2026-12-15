import { ImageResponse } from "next/og";
import { bio } from "@/data";

export const alt = `${bio.preferredName}, ${bio.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A Google-knowledge-panel style card, echoing the site. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Google-style wordmark of the first name */}
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          {[...bio.preferredGivenName].map((ch, i) => (
            <span key={i} style={{ color: ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853"][i % 5] }}>
              {ch}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          {/* Avatar inside a Google-colour ring. Satori has no conic-gradient,
              so the ring is four quarter borders on a rotated square. */}
          <div style={{ width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                width: 200,
                height: 200,
                borderRadius: "50%",
                borderWidth: 12,
                borderStyle: "solid",
                borderTopColor: "#ea4335",
                borderRightColor: "#fbbc05",
                borderBottomColor: "#34a853",
                borderLeftColor: "#4285f4",
                transform: "rotate(45deg)",
              }}
            />
            <div
              style={{
                width: 164,
                height: 164,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: "#a8d8f8",
                color: "#0b3d63",
                fontSize: 86,
                fontWeight: 700,
              }}
            >
              R
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 700, color: "#202124" }}>{bio.preferredName}</div>
            <div style={{ fontSize: 34, color: "#5f6368", marginTop: 8 }}>{bio.title}</div>
            <div style={{ fontSize: 26, color: "#70757a", marginTop: 20 }}>
              Rutgers M.S. Computer Science · New Brunswick, NJ
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#70757a" }}>
          <span>{bio.github.replace("https://", "")}</span>
          <span>{bio.email}</span>
        </div>
      </div>
    ),
    size,
  );
}
