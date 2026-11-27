"use client";

import { useEffect, useRef, useState } from "react";
import type { PipelineStage } from "@/data";

const STEP_MS = 1100;

export function Pipeline({ stages }: { stages: PipelineStage[] }) {
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLOListElement>(null);
  const current = held ?? step;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || held !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % stages.length), STEP_MS);
    return () => clearInterval(id);
  }, [inView, held, stages.length]);

  return (
    <ol ref={ref} onPointerLeave={() => setHeld(null)} aria-label="How data flows through it">
      {stages.map((s, i) => {
        const on = i === current;
        const passed = i < current;
        const last = i === stages.length - 1;
        return (
          <li key={s.label} onPointerEnter={() => setHeld(i)} className="grid grid-cols-[2rem_1fr] gap-x-4">
            <div className="flex flex-col items-center">
              <span
                className={`z-10 grid size-8 shrink-0 place-items-center rounded-full border-2 font-mono text-xs transition-[transform,background-color,border-color,color] duration-300 ${
                  on
                    ? "scale-110 border-accent bg-accent text-accent-ink"
                    : passed
                      ? "border-accent/60 bg-bg text-accent-text"
                      : "border-line-2 bg-bg text-ink-3"
                }`}
              >
                {i + 1}
              </span>
              {last ? null : <span aria-hidden className={`flow-line my-1 min-h-4 w-0.5 flex-1 ${i === current - 1 ? "is-hot" : ""}`} />}
            </div>
            <div className={`pt-0.5 transition-opacity duration-300 ${last ? "" : "pb-5"} ${on ? "opacity-100" : "opacity-65"}`}>
              <p className="font-display text-lg font-semibold leading-tight tracking-tight">{s.label}</p>
              <p className="mt-1 text-sm leading-snug text-ink-2">{s.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
