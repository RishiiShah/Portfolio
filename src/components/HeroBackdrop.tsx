"use client";

import { useEffect, useRef } from "react";

/** Quiet dot grid; a soft accent glow follows the pointer while the hero is on screen. */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    let lit = false;
    let raf = 0;
    let gx = 0;
    let gy = 0;

    const paint = () => {
      raf = 0;
      el.style.setProperty("--mx", `${gx}px`);
      el.style.setProperty("--my", `${gy}px`);
    };

    const onMove = (e: PointerEvent) => {
      if (!inView || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      if (inside !== lit) {
        lit = inside;
        el.dataset.lit = String(inside);
      }
      if (!inside) return;
      gx = x;
      gy = y;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (!inView && lit) {
          lit = false;
          el.dataset.lit = "false";
        }
      },
      { rootMargin: "80px" },
    );
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden data-lit="false" className="hero-field pointer-events-none absolute inset-0">
      <div className="hero-dots absolute inset-0" />
      <div className="hero-dots-lit absolute inset-0" />
    </div>
  );
}
