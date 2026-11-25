import type { CSSProperties } from "react";

/** Per-letter hover wiggle; entrance is a short opacity cascade (no clip/rise jank). */
export function SplitText({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="inline-block align-bottom">
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="char intro-char"
          style={{ "--i": i + offset } as CSSProperties}
        >
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}
