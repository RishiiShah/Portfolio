import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same royal-blue cursive "R" as the favicon, scaled for the home screen. */
export default async function AppleIcon() {
  const script = await readFile(join(process.cwd(), "src/app/_fonts/dancing-700.woff"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#4285f4",
          borderRadius: 40,
          color: "#fff",
          fontFamily: "Dancing Script",
          fontSize: 140,
          paddingBottom: 16,
        }}
      >
        R
      </div>
    ),
    { ...size, fonts: [{ name: "Dancing Script", data: script, style: "normal" }] },
  );
}
