"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { bio, sections } from "@/data";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = sections.filter((s) => s.id !== "contact");

function useNewJerseyTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "America/New_York",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    // A section counts as current while it crosses the band just below the header.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      if (els[0] && window.scrollY < els[0].offsetTop - window.innerHeight * 0.3) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return active;
}

export function Nav() {
  const time = useNewJerseyTime();
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const listRef = useRef<HTMLUListElement>(null);
  const [chip, setChip] = useState<{ x: number; w: number } | null>(null);

  // The teal chip slides to whichever link is current.
  useLayoutEffect(() => {
    const place = () => {
      const a = active ? listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`) : null;
      setChip(a ? { x: a.offsetLeft, w: a.offsetWidth } : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header className="shell fixed inset-x-0 top-3 z-50">
      <div
        className={`mx-auto w-full rounded-[1.75rem] border-2 border-ink backdrop-blur-xl transition-[background-color,box-shadow] duration-500 md:w-[min(100%,66rem)] ${
          scrolled || open ? "bg-bg-2/90 shadow-[5px_5px_0_var(--color-ink)]" : "bg-bg/60 shadow-[3px_3px_0_var(--color-ink)]"
        }`}
      >
        <nav className="flex h-[4.25rem] items-center justify-between gap-4 px-3 md:h-[4.75rem] md:pl-4 md:pr-3" aria-label="Main">
          <a href="#top" onClick={() => setOpen(false)} className="group flex items-center gap-3" aria-label={`${bio.name}, back to top`}>
            <span className="grid size-11 place-items-center rounded-full border-2 border-ink bg-sun font-display text-base font-bold text-[#14213d] shadow-[2px_2px_0_var(--color-ink)] transition-transform duration-300 group-hover:-rotate-12">
              RS
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-base font-semibold tracking-tight">Rishabh Shah</span>
              <span className="label whitespace-nowrap !text-ink-3">{time ? `New Jersey · ${time}` : "\xa0"}</span>
            </span>
          </a>

          <div className="flex items-center gap-1.5 text-base">
            <ul ref={listRef} className="relative mr-3 hidden items-center gap-1 md:flex">
              <span
                aria-hidden
                className={`absolute inset-y-0 left-0 rounded-full bg-ink/10 ring-1 ring-inset ring-ink/20 transition-[transform,width,opacity] duration-500 ease-out-expo ${chip ? "opacity-100" : "opacity-0"}`}
                style={{ width: chip?.w ?? 0, transform: `translateX(${chip?.x ?? 0}px)` }}
              />
              {links.map((l) => {
                const on = active === l.id;
                return (
                  <li key={l.id} data-id={l.id} className="relative">
                    <a
                      href={`#${l.id}`}
                      aria-current={on ? "location" : undefined}
                      className={`block rounded-full px-5 py-2.5 font-medium transition-colors ${on ? "text-ink" : "text-ink-2 hover:text-ink"}`}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <ThemeToggle />
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-accent ml-1 h-11 !rounded-full px-6 text-base !shadow-[3px_3px_0_var(--color-ink)]">
              Contact
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="ml-1 grid size-11 place-items-center rounded-full border-2 border-ink md:hidden"
            >
              <span aria-hidden className="relative block h-3 w-4">
                <span className={`absolute left-0 h-0.5 w-4 rounded-full bg-ink transition-all duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-[5px] h-0.5 w-4 rounded-full bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-0.5 w-4 rounded-full bg-ink transition-all duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
              </span>
            </button>
          </div>
        </nav>

        <div id="mobile-menu" className={`grid transition-[grid-template-rows] duration-500 ease-out-expo md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <div className="overflow-hidden" inert={!open}>
            <ul className="px-5 pb-4">
              {links.map((l, i) => (
                <li key={l.id} className="border-t border-line-2">
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.id ? "location" : undefined}
                    className="flex items-baseline justify-between py-3.5"
                  >
                    <span className={`font-display text-3xl font-semibold tracking-tight ${active === l.id ? "text-accent" : ""}`}>{l.label}</span>
                    <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
