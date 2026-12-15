import { ImageResponse } from "next/og";
import { bio, projects } from "@/data";

export const alt = `${bio.preferredName}, ${bio.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const letterColors = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853"];
const featuredCount = projects.filter((p) => p.featured || p.award).length;

/** The OG card is a miniature of the site: a search page for "rishi shah". */
export default function OpengraphImage() {
  const query = bio.preferredName.toLowerCase();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fff", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 36, padding: "40px 64px 28px", borderBottom: "1px solid #ebebeb" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
            {[...bio.preferredGivenName].map((ch, i) => (
              <span key={i} style={{ color: letterColors[i % letterColors.length] }}>
                {ch}
              </span>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flex: 1,
              height: 60,
              padding: "0 26px",
              borderRadius: 30,
              boxShadow: "0 1px 6px rgba(32,33,36,.28)",
              fontSize: 28,
              color: "#202124",
            }}
          >
            <span style={{ flex: 1, display: "flex" }}>{query}</span>
            <span style={{ display: "flex", position: "relative", width: 30, height: 30 }}>
              <span style={{ display: "flex", width: 20, height: 20, borderRadius: "50%", border: "3px solid #4285f4" }} />
              <span style={{ position: "absolute", right: 1, bottom: 1, width: 11, height: 3, borderRadius: 2, background: "#4285f4", transform: "rotate(45deg)" }} />
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "34px 36px 34px 64px" }}>
            <div style={{ fontSize: 22, color: "#70757a" }}>{`About ${featuredCount} featured results`}</div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", background: "#a8d8f8", color: "#0b3d63", fontSize: 22, fontWeight: 700 }}>
                  R
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: 22, color: "#202124" }}>{bio.preferredName}</span>
                  <span style={{ fontSize: 18, color: "#4d5156" }}>{bio.github.replace("https://", "")}</span>
                </div>
              </div>
              <div style={{ fontSize: 40, color: "#1a0dab", marginTop: 16 }}>{`${bio.preferredName} - ${bio.title}`}</div>
              <div style={{ fontSize: 24, lineHeight: 1.45, color: "#4d5156", marginTop: 12 }}>
                Rutgers M.S. Computer Science student and two-time hackathon winner building scalable backends, AI-enabled products, and computer vision research.
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 400, padding: "34px 48px", borderLeft: "1px solid #ebebeb" }}>
            <div style={{ width: 176, height: 176, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  width: 176,
                  height: 176,
                  borderRadius: "50%",
                  borderWidth: 11,
                  borderStyle: "solid",
                  borderTopColor: "#4285f4",
                  borderRightColor: "#ea4335",
                  borderBottomColor: "#34a853",
                  borderLeftColor: "#4285f4",
                  transform: "rotate(-45deg)",
                }}
              />
              <div style={{ width: 144, height: 144, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", background: "#a8d8f8", color: "#0b3d63", fontSize: 78, fontWeight: 700 }}>
                R
              </div>
            </div>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#202124", marginTop: 26 }}>{bio.preferredName}</div>
            <div style={{ fontSize: 24, color: "#5f6368", marginTop: 6, textAlign: "center" }}>{bio.title}</div>
            <div style={{ fontSize: 22, color: "#70757a", marginTop: 20, textAlign: "center" }}>New Brunswick, NJ</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
