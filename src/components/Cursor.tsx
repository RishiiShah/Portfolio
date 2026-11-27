"use client";

import { useEffect, useRef, useState } from "react";

type Mode = { kind: "idle" } | { kind: "hover"; label?: string };

const INTERACTIVE = "a, button, [data-sticker], [data-cursor], [role='tab']";
const ARROW = "M2 2L21 12.5L10 15.5L5 22Z";
const HOTSPOT = 3;

function modeFor(target: EventTarget | null): Mode {
  const el = (target as Element | null)?.closest?.(INTERACTIVE);
  if (!el) return { kind: "idle" };
  const label =
    el.getAttribute("data-cursor") ??
    (el.hasAttribute("data-sticker") ? "drag" : el.getAttribute("target") === "_blank" ? "visit ↗" : undefined);
  return { kind: "hover", label };
}

export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const labelEl = useRef<HTMLSpanElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    // The cursor must sit in the top layer to stay above <dialog>; without the Popover API, keep the native cursor.
    const sync = () => setEnabled(fine.matches && "showPopover" in HTMLElement.prototype);
    sync();
    fine.addEventListener("change", sync);
    return () => fine.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;
    let modeKey = "idle";
    let visible = false;
    let hover = false;

    const setVisible = (on: boolean) => {
      if (on === visible || !root.current) return;
      visible = on;
      root.current.style.opacity = on ? "1" : "0";
    };

    const applyMode = (next: Mode) => {
      const label = next.kind === "hover" ? next.label : undefined;
      const key = next.kind === "hover" ? `h:${label ?? ""}` : "idle";
      if (key === modeKey) return;
      modeKey = key;
      hover = next.kind === "hover";
      if (labelEl.current) {
        labelEl.current.textContent = label ?? "";
        labelEl.current.style.opacity = label ? "1" : "0";
        labelEl.current.style.scale = label ? "1" : "0.5";
      }
      if (svg.current) {
        svg.current.style.scale = hover ? "1.12" : "1";
        svg.current.style.rotate = hover ? "-8deg" : "0deg";
        const path = svg.current.querySelector("[data-fill]");
        if (path instanceof SVGElement) {
          path.style.fill = hover ? "var(--color-accent)" : "var(--color-ink)";
          path.style.stroke = hover ? "var(--color-accent)" : "var(--color-ink)";
        }
      }
    };

    const tick = () => {
      const ease = still ? 1 : 0.28;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      pos.x += dx * ease;
      pos.y += dy * ease;
      if (tag.current) tag.current.style.transform = `translate3d(${pos.x + 18}px, ${pos.y + 22}px, 0)`;
      raf = Math.abs(dx) + Math.abs(dy) > 0.2 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (arrow.current) {
        arrow.current.style.transform = `translate3d(${e.clientX - HOTSPOT}px, ${e.clientY - HOTSPOT}px, 0)`;
      }
      setVisible(true);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onOver = (e: Event) => applyMode(modeFor(e.target));
    const onDown = () => {
      if (svg.current) svg.current.style.scale = "0.85";
    };
    const onUp = () => {
      if (svg.current) svg.current.style.scale = hover ? "1.12" : "1";
    };
    const onLeave = () => setVisible(false);
    const onClick = (e: MouseEvent) => requestAnimationFrame(() => onOver(e));

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    html.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("click", onClick);
      html.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  // Re-enter the top layer after any <dialog> opens so the cursor stays above it.
  useEffect(() => {
    const el = root.current;
    if (!enabled || !el) return;
    let dialogOpen = false;
    const promote = () => {
      try {
        el.hidePopover();
      } catch {}
      el.showPopover();
    };
    promote();
    const mo = new MutationObserver(() => {
      const now = !!document.querySelector("dialog[open]");
      if (now && !dialogOpen) promote();
      dialogOpen = now;
    });
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["open"] });
    return () => {
      mo.disconnect();
      try {
        el.hidePopover();
      } catch {}
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={root}
      aria-hidden
      popover="manual"
      className="pointer-events-none fixed inset-0 z-[70] m-0 size-full max-h-none max-w-none overflow-visible border-0 bg-transparent p-0 opacity-0 transition-opacity duration-200"
    >
      <div ref={tag} className="absolute left-0 top-0 will-change-transform">
        <span
          ref={labelEl}
          className="block origin-top-left scale-50 whitespace-nowrap rounded-full rounded-tl-sm bg-accent px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-accent-ink opacity-0 shadow-[2px_2px_0_var(--color-ink)] transition-[scale,opacity] duration-200 ease-out"
        />
      </div>
      <div ref={arrow} className="absolute left-0 top-0 will-change-transform">
        <svg
          ref={svg}
          width="28"
          height="28"
          viewBox="0 0 28 28"
          className="origin-[3px_3px] drop-shadow-[2px_3px_2px_rgb(0_0_0/0.28)] transition-[scale,rotate] duration-200 ease-out"
        >
          <path d={ARROW} fill="var(--color-bg)" stroke="var(--color-bg)" strokeWidth="5" strokeLinejoin="round" />
          <path
            data-fill
            d={ARROW}
            strokeWidth="2.5"
            strokeLinejoin="round"
            fill="var(--color-ink)"
            stroke="var(--color-ink)"
            className="transition-[fill,stroke] duration-200"
          />
        </svg>
      </div>
    </div>
  );
}
