import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { bio, projects, publications } from "@/data";

export const alt = `${bio.preferredName}, ${bio.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const letterColors = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853"];
const featured = projects.filter((p) => p.featured || p.award).length;
const wins = projects.filter((p) => p.award).length;

/**
 * A Google search box mid-autocomplete: the query is "rishi shah", and the
 * suggestion dropdown lists his highlights. Royal-blue cursive "R" avatar.
 */
export default async function OpengraphImage() {
  const script = await readFile(join(process.cwd(), "src/app/_fonts/dancing-700.woff"));

  const suggestions = [
    `${bio.title.toLowerCase()}`,
    `rutgers m.s. computer science`,
    `${featured} featured projects, ${publications.length} papers`,
    `${wins}-time hackathon winner`,
  ];

  const muted = "#70757a";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "70px 0 0",
          background: "#fff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* wordmark */}
        <div style={{ display: "flex", fontSize: 58, fontWeight: 700, marginBottom: 36 }}>
          {[...bio.preferredGivenName].map((ch, i) => (
            <span key={i} style={{ color: letterColors[i % letterColors.length] }}>
              {ch}
            </span>
          ))}
        </div>

        {/* search box with an open suggestion list */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 860,
            borderRadius: 28,
            background: "#fff",
            boxShadow: "0 1px 8px rgba(32,33,36,.22)",
            paddingBottom: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", height: 72, padding: "0 28px", borderBottom: "1px solid #ececec" }}>
            {/* avatar: royal-blue cursive R */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#4285f4",
                color: "#fff",
                fontFamily: "Dancing Script",
                fontSize: 36,
                paddingBottom: 4,
              }}
            >
              R
            </div>
            <span style={{ marginLeft: 20, fontSize: 32, color: "#202124" }}>{bio.preferredName.toLowerCase()}</span>
            <span style={{ display: "flex", width: 2, height: 36, marginLeft: 2, background: "#4285f4" }} />
          </div>

          {suggestions.map((s) => (
            <div key={s} style={{ display: "flex", alignItems: "center", height: 58, padding: "0 28px" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={muted} strokeWidth={2} strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span style={{ marginLeft: 20, fontSize: 26, color: "#3c4043" }}>{`${bio.preferredName.toLowerCase()} ${s}`}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", marginTop: 48, fontSize: 24, color: muted }}>
          {bio.github.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Dancing Script", data: script, style: "normal" }] },
  );
}
