import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { bio, projects, publications } from "@/data";

export const alt = `${bio.preferredName}, ${bio.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const featured = projects.filter((p) => p.featured || p.award).length;
const wins = projects.filter((p) => p.award).length;

/** Terminal output: `whoami` printing Rishi as a build log on ink. */
export default async function OpengraphImage() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "src/app/_fonts/JetBrainsMono-Regular.ttf")),
    readFile(join(process.cwd(), "src/app/_fonts/JetBrainsMono-Bold.ttf")),
  ]);

  const green = "#5ee0ff";
  const dim = "#8a867c";
  const bone = "#efebe2";
  const amber = "#ffb547";

  const line = (prefix: string, prefixColor: string, text: string, textColor = bone) => (
    <div style={{ display: "flex", gap: 14 }}>
      <span style={{ color: prefixColor }}>{prefix}</span>
      <span style={{ color: textColor }}>{text}</span>
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 48,
          background: "#0d0d0c",
          fontFamily: "JetBrains Mono",
        }}
      >
        {/* window chrome */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            borderRadius: 18,
            border: "1px solid #34342e",
            background: "#131311",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "18px 22px", borderBottom: "1px solid #24241f" }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: "50%", background: "#ff5f57" }} />
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: "50%", background: "#febc2e" }} />
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: "50%", background: "#28c840" }} />
            <div style={{ display: "flex", marginLeft: 16, fontSize: 20, color: dim }}>rishi@portfolio ~ %</div>
          </div>

          {/* body */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "30px 36px", fontSize: 28, lineHeight: 1.1 }}>
            {line("$", green, "whoami")}
            <div style={{ display: "flex", gap: 20, alignItems: "baseline" }}>
              <span style={{ color: bone, fontSize: 56, fontWeight: 700 }}>{bio.preferredName}</span>
              <span style={{ color: dim, fontSize: 24 }}>{bio.title.toLowerCase()}</span>
            </div>

            <div style={{ display: "flex", height: 1, background: "#24241f", margin: "6px 0" }} />

            {line("✓", green, `${featured} featured projects shipped`)}
            {line("✓", green, `${publications.length} papers published`)}
            {line("✓", green, `${wins} hackathons won`)}
            {line("~", amber, "m.s. computer science · rutgers · new brunswick, nj")}

            <div style={{ display: "flex", gap: 14, marginTop: 6 }}>
              <span style={{ color: green }}>$</span>
              <span style={{ color: bone }}>open {bio.github.replace("https://", "")}</span>
              <span style={{ display: "flex", width: 14, height: 30, background: bone, marginLeft: 4 }} />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
