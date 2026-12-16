"use client";

import { useEffect, useRef, useState } from "react";
import { bio } from "@/data";
import { aiOverview, type Tab } from "./serp-data";

const words = aiOverview.paragraphs.map((p) => p.split(" "));
const totalWords = words.reduce((n, p) => n + p.length, 0);

/**
 * A Google "AI Mode" style overview. The text is composed from this site's own
 * data (see aiOverview); it streams in word by word to read like a generated
 * answer. A note makes clear it is a summary, not a live model.
 */
export default function AiMode({ onSearch, onTab }: { onSearch: (q: string) => void; onTab: (t: Tab) => void }) {
  const [shown, setShown] = useState(0);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) {
      setShown(totalWords);
      return;
    }
    setShown(0);
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= totalWords) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 15);
    return () => clearInterval(id);
  }, []);

  const done = shown >= totalWords;
  let cursor = 0;

  return (
    <div className="ai">
      <div className="ai-head">
        <span className="ai-spark" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z" />
          </svg>
        </span>
        <span className="ai-title">AI overview</span>
        {!done && <span className="ai-status" aria-live="polite">Generating...</span>}
      </div>

      <div className="ai-body">
        {words.map((para, pi) => (
          <p key={pi}>
            {para.map((w, wi) => {
              const i = cursor++;
              return (
                <span key={wi} className="ai-word" style={{ opacity: i < shown ? 1 : 0 }}>
                  {w}{wi < para.length - 1 ? " " : ""}
                </span>
              );
            })}
          </p>
        ))}
      </div>

      <p className="ai-note">
        This overview is generated from {bio.preferredGivenName}&apos;s own portfolio data, not a live language model.
      </p>

      {done && (
        <>
          <div className="ai-sources">
            <span>Sources</span>
            {aiOverview.sources.map((s) =>
              "href" in s && s.href ? (
                <a key={s.label} href={s.href} className="ai-chip">
                  {s.label}
                </a>
              ) : (
                <button key={s.label} className="ai-chip" onClick={() => onTab(s.tab!)}>
                  {s.label}
                </button>
              ),
            )}
          </div>

          <div className="ai-followups">
            <p className="ai-followups-label">Ask a follow-up</p>
            {aiOverview.followUps.map((f) => (
              <button key={f.label} className="ai-followup" onClick={() => onSearch(`${bio.preferredName.toLowerCase()} ${f.query.toLowerCase()}`)}>
                <span>{f.label}</span>
                <span aria-hidden>→</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
