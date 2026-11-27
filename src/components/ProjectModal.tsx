"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pipelines, type Project, type ProjectLink } from "@/data";
import { Pipeline } from "@/components/Pipeline";
import { TechChip } from "@/components/TechIcon";

const LINK_LABEL: Record<ProjectLink["type"], string> = {
  demo: "Live site",
  video: "Watch demo",
  source: "Source",
  paper: "Paper",
  blog: "Write-up",
  package: "PyPI",
};

type CaseProject = Project & Required<Pick<Project, "caseStudy">>;

const LINK_PRIORITY: ProjectLink["type"][] = ["demo", "video", "paper", "blog", "package", "source"];

function Body({ project }: { project: CaseProject }) {
  const cs = project.caseStudy;
  const flow = pipelines[project.slug];
  const tabs = (
    [
      ["Story", "story"],
      flow ? ["Data flow", "flow"] : null,
      project.architectureNotes?.length ? ["How it works", "arch"] : null,
      project.challenges?.length ? ["Hard parts", "hard"] : null,
      project.lessons?.length ? ["What I learned", "learn"] : null,
    ] as ([string, string] | null)[]
  ).filter((t): t is [string, string] => !!t);
  const [tab, setTab] = useState(0);
  const key = tabs[Math.min(tab, tabs.length - 1)][1];
  const list = key === "arch" ? project.architectureNotes : key === "hard" ? project.challenges : key === "learn" ? project.lessons : null;
  const [lead, ...rest] = project.metrics ?? [];

  return (
    <div className="grid gap-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 [animation:pop-in_0.4s_var(--ease-out-expo)_backwards]">
      <div className="flex min-w-0 flex-col gap-6 lg:min-h-0 lg:overflow-y-auto lg:pr-1">
        {project.shot ? (
          <figure className="overflow-hidden rounded-2xl border border-line-2 bg-bg-2 shadow-[4px_4px_0_var(--color-ink)]">
            <figcaption className="flex items-center gap-3 border-b border-line-2 px-4 py-2 font-mono text-xs text-ink-3">
              <span aria-hidden className="flex gap-1.5">
                <span className="size-2 rounded-full bg-line-2" />
                <span className="size-2 rounded-full bg-line-2" />
                <span className="size-2 rounded-full bg-line-2" />
              </span>
              {project.shot.label}
            </figcaption>
            <Image
              src={project.shot.src}
              width={project.shot.width}
              height={project.shot.height}
              alt=""
              sizes="(min-width: 1024px) 480px, 100vw"
              className="block h-auto w-full"
            />
          </figure>
        ) : null}
        {lead ? (
          <dl>
            <div className="border-l-2 border-accent pl-4">
              <dt className="label">{lead.label}</dt>
              <dd className="mt-1 font-display text-4xl font-semibold leading-none tracking-tight text-accent-text md:text-5xl">{lead.value}</dd>
            </div>
            {rest.length ? (
              <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5">
                {rest.map((m) => (
                  <div key={m.label}>
                    <dt className="label">{m.label}</dt>
                    <dd className="mt-1 font-display text-lg font-medium tracking-tight">{m.value}</dd>
                  </div>
                ))}
              </div>
            ) : null}
          </dl>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-col max-lg:order-first lg:min-h-0">
        <div className="flex flex-wrap gap-x-6 border-b border-line" role="group" aria-label="Project details">
          {tabs.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === tab}
              onClick={() => setTab(i)}
              className={`-mb-px border-b-2 pb-3 pt-1 text-sm transition-colors duration-200 ${
                i === tab ? "border-accent font-medium text-ink" : "border-transparent text-ink-3 hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div key={key} className="mt-2 [animation:pop-in_0.3s_var(--ease-out-expo)_backwards] lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-1">
          {key === "story" ? (
            <div>
              <div className="divide-y divide-line">
                <div className="grid gap-1.5 py-4 md:grid-cols-[7.5rem_1fr] md:gap-4">
                  <p className="label pt-1">The problem</p>
                  <p className="leading-snug text-ink-2">{cs.problem}</p>
                </div>
                <div className="grid gap-1.5 py-4 md:grid-cols-[7.5rem_1fr] md:gap-4">
                  <p className="label pt-1">What I built</p>
                  <p className="leading-snug text-ink-2">{cs.built}</p>
                </div>
                <div className="grid gap-1.5 py-4 md:grid-cols-[7.5rem_1fr] md:gap-4">
                  <p className="label pt-1 !text-accent-text">What came of it</p>
                  <p className="border-l-2 border-accent pl-4 text-lg font-medium leading-snug">{cs.result}</p>
                </div>
              </div>
              {project.role ? <p className="mt-2 text-sm leading-relaxed text-ink-3">My role: {project.role}</p> : null}
            </div>
          ) : key === "flow" && flow ? (
            <div className="pt-4">
              <p className="mb-4 hidden text-sm text-ink-3 md:block">Hover a stage to pause it.</p>
              <Pipeline stages={flow} />
            </div>
          ) : (
            <ol className="divide-y divide-line">
              {list?.map((item, i) => (
                <li key={item} className="flex gap-4 py-3.5 text-[0.95rem] leading-snug text-ink-2">
                  <span className="shrink-0 pt-0.5 font-mono text-xs text-accent-text">0{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({
  projects,
  slug,
  onSelect,
  onClose,
}: {
  projects: CaseProject[];
  slug: string;
  onSelect: (slug: string) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);
  const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
  const project = projects[index];

  const requestClose = () => {
    const d = ref.current;
    if (!d || closing.current) return;
    closing.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    d.dataset.closing = "true";
    setTimeout(onClose, 200);
  };
  const go = (delta: number) => onSelect(projects[(index + delta + projects.length) % projects.length].slug);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const opener = document.activeElement as HTMLElement | null;
    d.showModal();
    return () => {
      if (d.open) d.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const links = [...(project.links ?? [])].sort((a, b) => LINK_PRIORITY.indexOf(a.type) - LINK_PRIORITY.indexOf(b.type));
  const nav = "grid size-10 place-items-center rounded-full border border-line-2 text-lg transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink";

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => e.target === e.currentTarget && requestClose()}
      className="project-dialog m-auto h-[min(92dvh,52rem)] w-[min(76rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl border-2 border-ink bg-bg p-0 text-ink shadow-[8px_8px_0_var(--color-ink)] backdrop:bg-black/60 backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <header className="shrink-0 border-b border-line px-5 py-5 md:px-8 md:py-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="font-mono text-xs text-ink-3">
                {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {project.year}
              </p>
              {project.award ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-xs text-accent-text">✦ {project.award}</span>
              ) : null}
            </div>
            <h3 id="project-title" className="mt-3 font-display text-4xl font-semibold leading-none tracking-tight md:text-5xl">
              {project.title.split(/:| & | via /)[0]}
            </h3>
            <p className="mt-3 max-w-3xl text-base leading-snug text-ink-2 md:text-lg">{project.tagline}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous project" className={nav}>
              ←
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next project" className={nav}>
              →
            </button>
            <button type="button" onClick={requestClose} aria-label="Close" className={nav}>
              ✕
            </button>
          </div>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-6 md:px-8 lg:overflow-hidden">
        <Body key={project.slug} project={project} />
      </div>

      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-4 md:px-8">
        <ul className="hidden flex-wrap gap-2 md:flex">
          {project.tech.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-10 items-center rounded-xl px-4 text-sm font-medium transition-[transform,box-shadow,border-color,color] duration-150 ${
                i === 0
                  ? "border-2 border-ink bg-accent text-accent-ink shadow-[3px_3px_0_var(--color-ink)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  : "border border-line-2 hover:border-accent hover:text-accent-text"
              }`}
            >
              {LINK_LABEL[l.type]} ↗
            </a>
          ))}
        </div>
            </footer>
    </dialog>
  );
}
