"use client";

import { useState, type CSSProperties } from "react";
import { projects, type Project } from "@/data";
import { ProjectModal } from "@/components/ProjectModal";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { TechIcon } from "@/components/TechIcon";
import { techIcons } from "@/data/tech-icons";

const caseStudies = projects.filter((p): p is Project & Required<Pick<Project, "caseStudy">> => !!p.caseStudy);
const others = projects.filter((p) => !p.caseStudy);

const FILTERS = [
  { label: "Everything", tags: [] },
  { label: "Full-stack", tags: ["Full-stack"] },
  { label: "Backend & systems", tags: ["Backend", "Systems", "Developer Tools"] },
  { label: "AI / ML", tags: ["AI/ML", "MLOps"] },
  { label: "Research", tags: ["Research"] },
] as const;

function TechStack({ tech, className }: { tech: string[]; className: string }) {
  const iconed = tech.filter((t) => techIcons[t]).slice(0, 6);
  return (
    <span aria-hidden className={`flex ${className}`}>
      {iconed.map((t, i) => (
        <span
          key={t}
          title={t}
          className="-ml-2 grid size-9 place-items-center rounded-full border border-line-2 bg-bg-2 transition-[margin,transform] duration-300 ease-out first:ml-0 group-hover:ml-1 group-hover:first:ml-0 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          style={{ zIndex: iconed.length - i } as CSSProperties}
        >
          <TechIcon name={t} size={18} square />
        </span>
      ))}
    </span>
  );
}

function Row({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const punch = project.metrics?.[0];
  return (
    <li
      className="border-b border-line [animation:pop-in_0.4s_var(--ease-out-expo)_backwards]"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        data-cursor="read"
        className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 text-left md:grid-cols-[5rem_1fr_14rem_5rem_2rem] md:py-8"
      >
        <span className="font-mono text-sm text-ink-3 transition-colors group-hover:text-accent-text">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span>
          <span className="block font-display text-[clamp(1.85rem,4.5dvw,3.75rem)] font-semibold leading-none tracking-tight transition-transform duration-300 ease-out-expo group-hover:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
            {project.title.split(/:| & | via /)[0]}
          </span>
          {project.award ? (
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-xs text-accent-text">
              ✦ {project.award}
            </span>
          ) : null}
          <span className="mt-4 block max-w-2xl text-base leading-snug text-ink-2 md:text-lg">{project.tagline}</span>
          <TechStack tech={project.tech} className="mt-4 md:hidden" />
        </span>
        <span className="hidden md:block">
          {punch ? (
            <span className="block">
              <span className="font-display text-2xl font-semibold tracking-tight text-ink">{punch.value}</span>
              <span className="mt-1 block text-xs text-ink-3">{punch.label}</span>
            </span>
          ) : (
            <span className="block text-sm text-ink-2">{project.tags.join(" / ")}</span>
          )}
          <TechStack tech={project.tech} className="mt-4" />
        </span>
        <span className="hidden font-mono text-sm text-ink-3 md:block">{project.year}</span>
        <span
          aria-hidden
          className="grid size-8 place-items-center rounded-full border border-line-2 text-lg transition-[transform,background-color,border-color,color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
        >
          ↗
        </span>
      </button>
    </li>
  );
}

export function Work() {
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["label"]>("Everything");

  const active = FILTERS.find((f) => f.label === filter)!;
  const shown = caseStudies.filter(
    (p) => active.tags.length === 0 || p.tags.some((t) => (active.tags as readonly string[]).includes(t)),
  );
  const openSlug = open && shown.some((p) => p.slug === open) ? open : null;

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
        <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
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
        <ul key={filter}>
          {shown.map((p, i) => (
            <Row key={p.slug} project={p} index={i} onOpen={() => setOpen(p.slug)} />
          ))}
        </ul>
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
