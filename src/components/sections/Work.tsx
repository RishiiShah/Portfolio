"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { projects, type Project } from "@/data";
import { ProjectModal } from "@/components/ProjectModal";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { TechIcon } from "@/components/TechIcon";
import { techIcons } from "@/data/tech-icons";

/** Where stacked cards pin: below the nav and the pinned filter row (10rem). Keep in sync with .stack-card in globals.css. */
const PIN = 160;

const caseStudies = projects.filter((p): p is Project & Required<Pick<Project, "caseStudy">> => !!p.caseStudy);
const others = projects.filter((p) => !p.caseStudy);

const FILTERS = [
  { label: "Everything", tags: [] },
  { label: "Full-stack", tags: ["Full-stack"] },
  { label: "Backend & systems", tags: ["Backend", "Systems", "Developer Tools"] },
  { label: "AI / ML", tags: ["AI/ML", "MLOps"] },
  { label: "Research", tags: ["Research"] },
] as const;

const TINTS = ["bg-sun", "bg-accent", "bg-mint", "bg-cobalt"] as const;

function TechStack({ tech, className }: { tech: string[]; className: string }) {
  const iconed = tech.filter((t) => techIcons[t]).slice(0, 6);
  return (
    <span aria-hidden className={`flex gap-1.5 ${className}`}>
      {iconed.map((t, i) => (
        <span
          key={t}
          title={t}
          className="grid size-9 place-items-center rounded-full border border-line-2 bg-bg-2"
          style={{ zIndex: iconed.length - i } as CSSProperties}
        >
          <TechIcon name={t} size={18} square />
        </span>
      ))}
    </span>
  );
}

function Story({ project, index, total, onOpen, setRef }: { project: Project; index: number; total: number; onOpen: () => void; setRef: (el: HTMLElement | null) => void }) {
  const cs = project.caseStudy;
  const metrics = (project.metrics ?? []).slice(0, 3);
  const name = project.title.split(/:| & | via /)[0];
  return (
    <article
      ref={setRef}
      id={`project-${project.slug}`}
      data-slug={project.slug}
      aria-label={name}
      className="stack-card mb-8 rounded-3xl border-2 border-ink bg-bg-2 p-5 shadow-[6px_6px_0_var(--color-ink)] md:mb-8 md:p-7 stack:mb-[45dvh] stack:h-[min(calc(100dvh-12rem),37rem)] [@media(max-height:800px)]:stack:p-5 stack:last:mb-16"
    >
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:gap-8 stack:h-full">
        <div className="relative flex min-h-0 min-w-0 flex-col">
          <span aria-hidden className="pointer-events-none absolute -top-3 right-0 select-none font-display text-7xl font-semibold leading-none tracking-tighter text-ink/[0.07] md:text-8xl">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="relative font-mono text-xs text-ink-3">
            {project.year} · {project.tags.slice(0, 2).join(" / ")} · {index + 1} of {total}
          </p>
          <h3 className="relative mt-2 font-display text-[clamp(2rem,3.6dvw,3.25rem)] font-semibold leading-[1.02] tracking-tight">{name}</h3>
          {project.award ? (
            <span className="mt-3 inline-flex w-fit -rotate-1 items-center gap-2 rounded-lg border-2 border-ink bg-sun px-2.5 py-0.5 text-xs font-semibold text-accent-ink shadow-[2px_2px_0_var(--color-ink)]">
              ✦ {project.award}
            </span>
          ) : null}
          <p className="mt-3 line-clamp-3 shrink-0 text-base leading-snug text-ink-2 [@media(max-height:800px)]:line-clamp-2">{project.tagline}</p>

          {cs ? (
            <dl className="mt-4 shrink-0 space-y-3 leading-relaxed [@media(max-height:800px)]:mt-3 [@media(max-height:800px)]:space-y-2">
              {(
                [
                  ["The problem", cs.problem],
                  ["What I built", cs.built],
                  ["What came of it", cs.result],
                ] as const
              ).map(([k, v], i) => (
                <div key={k} className={i === 2 ? "-rotate-[0.6deg] rounded-xl border-2 border-ink bg-bg p-3 shadow-[3px_3px_0_var(--color-ink)]" : ""}>
                  <dt className="flourish text-lg leading-none text-accent-text">{k}</dt>
                  <dd className={`mt-1 line-clamp-3 text-sm [@media(max-height:800px)]:line-clamp-2 ${i === 2 ? "text-ink" : "text-ink-2"}`}>{v}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-5 flex shrink-0 flex-wrap items-center justify-between gap-3 md:mt-auto md:pt-3">
            <TechStack tech={project.tech} className="" />
            <button
              type="button"
              onClick={onOpen}
              aria-haspopup="dialog"
              data-cursor="read"
              className="group inline-flex h-10 items-center gap-2 rounded-xl border-2 border-ink bg-accent px-4 font-display text-sm font-semibold text-accent-ink shadow-[3px_3px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              Deep dive
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </div>
        </div>

        <div className="flex min-h-0 min-w-0 flex-col justify-center gap-4">
          {project.shot ? (
            <figure className="-rotate-[0.6deg] overflow-hidden rounded-2xl border-2 border-ink bg-bg shadow-[5px_5px_0_var(--color-ink)] transition-transform duration-300 hover:rotate-0">
              <Image
                src={project.shot.src}
                width={project.shot.width}
                height={project.shot.height}
                alt={project.shot.label}
                sizes="(min-width: 768px) 36vw, 100vw"
                className="block h-auto w-full md:max-h-[21rem] md:object-cover md:object-top"
              />
            </figure>
          ) : null}
          {metrics.length ? (
            <dl className={`grid gap-3 ${project.shot ? "grid-cols-3" : "grid-cols-2 md:flex-1 md:content-center"}`}>
              {metrics.map((m, mi) => (
                <div
                  key={m.label}
                  className={`min-w-0 rounded-2xl border-2 border-ink p-3 text-accent-ink shadow-[3px_3px_0_var(--color-ink)] ${TINTS[mi % 3]} ${mi % 2 ? "rotate-2" : "-rotate-2"}`}
                >
                  <dd className={`font-display font-semibold leading-none tracking-tight ${m.value.length > 9 ? "text-sm lg:text-base" : "text-xl md:text-2xl"}`}>{m.value}</dd>
                  <dt className="mt-1.5 text-[0.7rem] leading-snug opacity-80">{m.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["label"]>("Everything");

  const active = FILTERS.find((f) => f.label === filter)!;
  const shown = useMemo(
    () => caseStudies.filter((p) => active.tags.length === 0 || p.tags.some((t) => (active.tags as readonly string[]).includes(t))),
    [active],
  );
  const openSlug = open && shown.some((p) => p.slug === open) ? open : null;
  const [current, setCurrent] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const activeSlug = shown.some((p) => p.slug === current) ? current : shown[0]?.slug;

  // Stacked cards (md+): scroll position drives a 0..1 "covered" value per card (a CSS variable), so the
  // per-frame work is arithmetic on cached positions, and the visual change is transform and opacity only.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px) and (min-height: 700px)");
    const els = shown.map((p) => refs.current[p.slug]).filter((el): el is HTMLElement => !!el);
    let tops: number[] = [];
    let hs: number[] = [];
    let raf = 0;
    const last = new Map<HTMLElement, string>();

    const measure = () => {
      tops = [];
      hs = [];
      if (!wide.matches || !els.length) return;
      let y = els[0].parentElement!.getBoundingClientRect().top + window.scrollY;
      for (const el of els) {
        tops.push(y);
        hs.push(el.offsetHeight);
        y += el.offsetHeight + parseFloat(getComputedStyle(el).marginBottom);
      }
    };
    const apply = () => {
      raf = 0;
      const sy = window.scrollY;
      const vh = window.innerHeight;
      let front = 0;
      els.forEach((el, i) => {
        let p = 0;
        if (tops.length) {
          if (tops[i] - sy <= vh * 0.45) front = i;
          const span = hs[i] * 0.9;
          if (tops[i + 1] !== undefined) p = Math.min(1, Math.max(0, (sy + PIN + span - tops[i + 1]) / span));
        }
        const v = p.toFixed(3);
        if (last.get(el) !== v) {
          last.set(el, v);
          el.style.setProperty("--p", v);
          if (p >= 1) el.dataset.gone = "";
          else delete el.dataset.gone;
        }
      });
      const slug = els[front]?.dataset.slug ?? null;
      setCurrent((c) => (c === slug ? c : slug));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const refresh = () => {
      measure();
      apply();
    };

    refresh();
    const ro = new ResizeObserver(refresh);
    if (els[0]) ro.observe(els[0].parentElement!);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", refresh);
      cancelAnimationFrame(raf);
    };
  }, [shown]);

  const goTo = (slug: string) => {
    const idx = shown.findIndex((p) => p.slug === slug);
    const first = refs.current[shown[0].slug];
    if (idx < 0 || !first) return;
    setCurrent(slug);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!window.matchMedia("(min-width: 768px) and (min-height: 700px)").matches) {
      refs.current[slug]?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      return;
    }
    // Cards are sticky, so their live rect is not their flow position: sum the heights above instead.
    const colTop = first.parentElement!.getBoundingClientRect().top + window.scrollY;
    let y = colTop;
    for (let j = 0; j < idx; j++) {
      const el = refs.current[shown[j].slug]!;
      y += el.offsetHeight + parseFloat(getComputedStyle(el).marginBottom);
    }
    window.scrollTo({ top: y - PIN, behavior: smooth ? "smooth" : "auto" });
  };

  const setFilterAndReset = (label: (typeof FILTERS)[number]["label"]) => {
    setFilter(label);
    setOpen(null);
  };

  return (
    <section id="work" className="shell scroll-mt-16 pb-28 pt-16 md:pb-40 md:pt-24">
      <SectionHead
        index="01"
        title="Things I've"
        flourish="built"
        note="Problems I couldn't leave alone, including two hackathon wins. Click any one for the story."
      />
      <Reveal>
        <div className="mb-8 flex flex-wrap items-center gap-2 stack:sticky stack:top-[5.5rem] stack:z-30 stack:-mx-3 stack:mb-4 stack:bg-bg stack:px-3 stack:py-3" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const count = caseStudies.filter(
              (p) => f.tags.length === 0 || p.tags.some((t) => (f.tags as readonly string[]).includes(t)),
            ).length;
            const on = f.label === filter;
            return (
              <button
                key={f.label}
                type="button"
                aria-pressed={on}
                onClick={() => setFilterAndReset(f.label)}
                className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm transition-[transform,background-color,border-color,color,box-shadow] duration-200 motion-reduce:transition-none ${
                  on
                    ? "-rotate-1 border-ink bg-ink text-bg shadow-[3px_3px_0_var(--color-accent)] motion-reduce:rotate-0"
                    : "border-line-2 text-ink-2 hover:-translate-y-0.5 hover:border-ink hover:text-ink motion-reduce:hover:translate-y-0"
                }`}
              >
                {f.label}
                <span className={`font-mono text-xs ${on ? "text-bg/70" : "text-ink-3"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        <div key={filter} className="grid gap-10 md:grid-cols-12 md:gap-12">
          <nav aria-label="Projects" className="hidden stack:sticky stack:top-40 md:col-span-3 md:block md:self-start">
            <ol className="space-y-1">
              {shown.map((p, i) => {
                const on = p.slug === activeSlug;
                return (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => goTo(p.slug)}
                      aria-current={on ? "true" : undefined}
                      className={`flex w-full items-baseline gap-3 rounded-xl border-2 px-3 py-2 text-left transition-[transform,box-shadow,background-color,border-color,color] duration-200 ${
                        on
                          ? `-translate-x-1 border-ink shadow-[4px_4px_0_var(--color-ink)] ${TINTS[i % 4]} ${i % 4 === 3 ? "text-white" : "text-accent-ink"}`
                          : "border-transparent text-ink-3 hover:translate-x-0.5 hover:text-ink"
                      }`}
                    >
                      <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-base font-medium tracking-tight">{p.title.split(/:| & | via /)[0]}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="min-w-0 md:col-span-9">
            {shown.map((p, i) => (
              <Story
                key={p.slug}
                project={p}
                index={i}
                total={shown.length}
                onOpen={() => setOpen(p.slug)}
                setRef={(el) => {
                  refs.current[p.slug] = el;
                }}
              />
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-20">
        <p className="flourish mb-6 text-3xl text-ink-2">Plus a few earlier experiments</p>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => {
            const href = p.links?.[0]?.url;
            const body = (
              <>
                <span className="font-mono text-xs text-ink-3">{p.year}</span>
                <span className="mt-3 block font-display text-xl font-medium tracking-tight">{p.title}</span>
                <span className="mt-2 block text-sm text-ink-2">{p.tagline}</span>
              </>
            );
            return (
              <li key={p.slug} className="bg-bg-2">
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full p-6 transition-colors hover:bg-bg-3">
                    {body}
                  </a>
                ) : (
                  <div className="h-full p-6">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
      {openSlug ? <ProjectModal projects={shown} slug={openSlug} onSelect={setOpen} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}
