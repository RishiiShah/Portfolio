"use client";

import { useEffect, useRef } from "react";

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Dithered wave field: slow noise waves drawn as Bayer-dithered squares, with a ripple that follows the pointer. */
export function HeroBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let pitch = 11;
    const resize = () => {
      const p = canvas.parentElement;
      if (!p) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = p.clientWidth;
      H = p.clientHeight;
      pitch = W < 768 ? 9 : 11;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };

    let base = "#525c75";
    let accent = "#2fc4ae";
    const readColors = () => {
      const cs = getComputedStyle(canvas);
      base = cs.getPropertyValue("--color-ink-3").trim() || base;
      accent = cs.getPropertyValue("--color-accent").trim() || accent;
    };

    let px = -9999;
    let py = -9999;
    let strength = 0;
    let target = 0;

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cols = Math.ceil(W / pitch);
      const rows = Math.ceil(H / pitch);
      const size = pitch * 0.34;
      for (let r = 0; r < rows; r++) {
        const y = r * pitch;
        for (let c = 0; c < cols; c++) {
          const x = c * pitch;
          const a = Math.sin(x * 0.012 + t * 0.5 + Math.sin(y * 0.008 + t * 0.3) * 2);
          const b = Math.sin((x * 0.7 + y * 0.5) * 0.01 - t * 0.35);
          let v = 0.5 + 0.28 * a + 0.22 * b;
          if (strength > 0.01) {
            const dx = x - px;
            const dy = y - py;
            const d = Math.sqrt(dx * dx + dy * dy);
            v += Math.exp(-d / 180) * Math.sin(d * 0.06 - t * 4) * 0.6 * strength;
          }
          v *= 0.3 + 0.7 * (x / W);
          if (v <= (BAYER[(r & 3) * 4 + (c & 3)] + 0.5) / 16) continue;
          const hot = v > 0.78;
          ctx.globalAlpha = hot ? 0.9 : 0.3;
          ctx.fillStyle = hot ? accent : base;
          ctx.fillRect(x, y, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    readColors();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      target = px >= 0 && py >= 0 && px <= r.width && py <= r.height ? 1 : 0;
    };

    if (reduce) {
      draw(2);
      const ro = new ResizeObserver(() => {
        resize();
        draw(2);
      });
      if (canvas.parentElement) ro.observe(canvas.parentElement);
      return () => ro.disconnect();
    }

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let lastDraw = 0;
    let frame = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - lastDraw < 33) return; // ~30 fps is plenty for slow waves
      lastDraw = now;
      strength += (target - strength) * 0.12;
      if (++frame % 60 === 0) readColors();
      draw(now / 1000);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden || !visible ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="hero-field pointer-events-none absolute inset-0 size-full" />;
}
