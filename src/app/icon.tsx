import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Royal-blue tile with a cursive white "R". */
export default async function Icon() {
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
          borderRadius: 13,
          color: "#fff",
          fontFamily: "Dancing Script",
          fontSize: 52,
          paddingBottom: 6,
        }}
      >
        R
      </div>
    ),
    { ...size, fonts: [{ name: "Dancing Script", data: script, style: "normal" }] },
  );
}
