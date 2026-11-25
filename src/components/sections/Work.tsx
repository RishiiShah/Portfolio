"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { pipelines, projects, type Project, type ProjectLink } from "@/data";
import { Pipeline } from "@/components/Pipeline";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { TechChip, TechIcon } from "@/components/TechIcon";
import { techIcons } from "@/data/tech-icons";

const LINK_LABEL: Record<ProjectLink["type"], string> = {
  demo: "Live site",
  video: "Watch demo",
  source: "Source",
  paper: "Paper",
  blog: "Write-up",
  package: "PyPI",
};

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

function DeepDive({ project }: { project: Project }) {
  const tabs = (
    [
      ["How it works", project.architectureNotes],
      ["Hard parts", project.challenges],
      ["What I learned", project.lessons],
    ] as [string, string[] | undefined][]
  ).filter((t): t is [string, string[]] => !!t[1]?.length);
  const [tab, setTab] = useState(0);
  if (!tabs.length) return null;
  const [, items] = tabs[Math.min(tab, tabs.length - 1)];

  return (
    <div className="mt-10 rounded-2xl border border-line p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="flourish text-2xl text-ink">Under the hood</p>
        <div className="flex gap-1 rounded-xl bg-bg-3 p-1" role="group" aria-label="Project details">
          {tabs.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === tab}
              onClick={() => setTab(i)}
              className={`rounded-lg px-3.5 py-3 text-sm transition-colors duration-200 md:py-1.5 ${
                i === tab ? "bg-ink text-bg" : "text-ink-2 hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {project.role ? <p className="mt-5 text-sm leading-relaxed text-ink-3">My role: {project.role}</p> : null}
      <ul key={tab} className="mt-6 grid gap-3 md:grid-cols-3">
        {items.map((item, i) => (
          <li
            key={item}
            className="rounded-xl bg-bg-2 p-5 text-[0.95rem] leading-relaxed text-ink-2 [animation:pop-in_0.35s_var(--ease-out-expo)_backwards]"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <span className="mb-2 block font-mono text-xs text-accent-text">0{i + 1}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({
  project,
  index,
  open,
  onToggle,
}: {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const cs = project.caseStudy!;
  const panelId = `case-${project.slug}`;
  const punch = project.metrics?.[0];
  return (
    <li
      className="border-b border-line [animation:pop-in_0.4s_var(--ease-out-expo)_backwards]"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        data-cursor={open ? "close" : "read"}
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
          {open ? null : (
            <span className="mt-4 block max-w-2xl text-base leading-snug text-ink-2 md:text-lg">{project.tagline}</span>
          )}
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
          className={`grid size-8 place-items-center rounded-full border border-line-2 text-lg transition-[transform,background-color,border-color,color] duration-300 ${
            open ? "rotate-45 border-accent bg-accent text-accent-ink" : "group-hover:border-ink"
          }`}
        >
          +
        </span>
      </button>

      <div
        id={panelId}
        className={`fold grid transition-[grid-template-rows] duration-[420ms] ease-out-expo ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="grid gap-10 pb-12 md:grid-cols-[5rem_1fr]">
            <span />
            <div>
              <p className="max-w-3xl text-xl leading-snug text-ink-2">{project.tagline}</p>
              {project.shot ? (
                <figure className="mt-10 max-w-4xl overflow-hidden rounded-2xl border border-line-2 bg-bg-2 shadow-[6px_6px_0_var(--color-ink)]">
                  <figcaption className="flex items-center gap-3 border-b border-line-2 px-4 py-2.5 font-mono text-xs text-ink-3">
                    <span aria-hidden className="flex gap-1.5">
                      <span className="size-2.5 rounded-full bg-line-2" />
                      <span className="size-2.5 rounded-full bg-line-2" />
                      <span className="size-2.5 rounded-full bg-line-2" />
                    </span>
                    {project.shot.label}
                  </figcaption>
                  <Image
                    src={project.shot.src}
                    width={project.shot.width}
                    height={project.shot.height}
                    alt=""
                    sizes="(min-width: 1024px) 896px, 100vw"
                    className="block h-auto w-full"
                  />
                </figure>
              ) : null}
              <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
                {(
                  [
                    ["The problem", cs.problem],
                    ["What I built", cs.built],
                    ["What came of it", cs.result],
                  ] as const
                ).map(([k, v], i) => (
                  <div key={k} className={`p-6 md:p-8 ${i === 2 ? "bg-accent text-accent-ink" : "bg-bg-2"}`}>
                    <p className={`label ${i === 2 ? "!text-accent-ink/90" : ""}`}>{k}</p>
                    <p className="mt-4 text-lg leading-snug">{v}</p>
                  </div>
                ))}
              </div>

              {project.metrics?.length ? (
                <dl
                  className={`mt-8 grid grid-cols-2 gap-6 ${project.metrics.length > 4 ? "md:grid-cols-3 lg:grid-cols-6" : "md:grid-cols-4"}`}
                >
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="label">{m.label}</dt>
                      <dd className="mt-2 font-display text-2xl font-medium tracking-tight">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {pipelines[project.slug] ? (
                <div className="mt-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="flourish text-2xl text-ink">How the data flows</p>
                    <p className="hidden text-sm text-ink-3 md:block">Hover a stage to pause it</p>
                  </div>
                  <div className="mt-5">
                    <Pipeline stages={pipelines[project.slug]!} />
                  </div>
                </div>
              ) : null}

              <DeepDive project={project} />

              <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <TechChip key={t} name={t} />
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  {project.links?.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center rounded-xl border border-line-2 px-4 text-sm transition-colors hover:border-accent hover:text-accent-text"
                    >
                      {LINK_LABEL[l.type]} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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

  const toggle = (slug: string) => {
    const next = openSlug === slug ? null : slug;
    setOpen(next);
    if (!next) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      document.getElementById(`case-${slug}`)?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
      });
    });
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
            <Row key={p.slug} project={p} index={i} open={openSlug === p.slug} onToggle={() => toggle(p.slug)} />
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
    </section>
  );
}
