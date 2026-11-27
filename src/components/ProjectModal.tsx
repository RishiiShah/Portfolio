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
/** With a screenshot the left panel is full, so only three numbers fit; without one it lists them all. */
const headlineCount = (p: Project) => (p.shot ? 3 : (p.metrics?.length ?? 0));

/** Left panel: what it is, what it looks like, the headline number, where to go. */
function Identity({ project, links }: { project: CaseProject; links: Project["links"] }) {
  const [lead, ...more] = (project.metrics ?? []).slice(0, headlineCount(project));
  return (
    <aside className="flex min-h-0 flex-col gap-6 border-b border-line bg-bg-2 p-6 md:p-8 lg:overflow-y-auto lg:border-b-0 lg:border-r [animation:pop-in_0.4s_var(--ease-out-expo)_backwards]">
      <div>
        <p className="font-mono text-xs text-ink-3">
          {project.year} · {project.tags.slice(0, 2).join(" / ")}
        </p>
        {project.award ? (
          <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-xs text-accent-text">✦ {project.award}</span>
        ) : null}
        <h3 id="project-title" className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
          {project.title.split(/:| & | via /)[0]}
        </h3>
        <p className="mt-3 text-base leading-snug text-ink-2">{project.tagline}</p>
      </div>

      {project.shot ? (
        <figure className="overflow-hidden rounded-xl border border-line-2 bg-bg shadow-[4px_4px_0_var(--color-ink)]">
          <Image
            src={project.shot.src}
            width={project.shot.width}
            height={project.shot.height}
            alt={project.shot.label}
            sizes="(min-width: 1024px) 440px, 100vw"
            className="block h-auto w-full"
          />
        </figure>
      ) : null}

      {lead ? (
        <dl>
          <div className="border-l-2 border-accent pl-4">
            <dt className="label !text-ink-3">{lead.label}</dt>
            <dd className="mt-1 font-display text-5xl font-semibold leading-none tracking-tight text-accent-text">{lead.value}</dd>
          </div>
          {more.length ? (
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
              {more.map((m) => (
                <div key={m.label}>
                  <dt className="label !text-ink-3">{m.label}</dt>
                  <dd className="mt-1 font-display text-lg font-medium tracking-tight">{m.value}</dd>
                </div>
              ))}
            </div>
          ) : null}
        </dl>
      ) : null}

      {links?.length ? (
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {links.map((l, i) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-11 items-center rounded-xl px-5 text-sm font-medium transition-[transform,box-shadow,border-color,color] duration-150 ${
                i === 0
                  ? "border-2 border-ink bg-accent text-accent-ink shadow-[3px_3px_0_var(--color-ink)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  : "border border-line-2 hover:border-accent hover:text-accent-text"
              }`}
            >
              {LINK_LABEL[l.type]} ↗
            </a>
          ))}
        </div>
      ) : null}
    </aside>
  );
}

/** Right panel: the narrative first, depth behind tabs. */
function Detail({ project }: { project: CaseProject }) {
  const cs = project.caseStudy;
  const flow = pipelines[project.slug];
  const metrics = project.metrics ?? [];
  const tabs = (
    [
      ["Story", "story"],
      metrics.length > headlineCount(project) ? ["Numbers", "nums"] : null,
      flow ? ["Data flow", "flow"] : null,
      project.architectureNotes?.length ? ["How it works", "arch"] : null,
      project.challenges?.length ? ["Hard parts", "hard"] : null,
      project.lessons?.length ? ["What I learned", "learn"] : null,
    ] as ([string, string] | null)[]
  ).filter((t): t is [string, string] => !!t);
  const [tab, setTab] = useState(0);
  const key = tabs[Math.min(tab, tabs.length - 1)][1];
  const list = key === "arch" ? project.architectureNotes : key === "hard" ? project.challenges : key === "learn" ? project.lessons : null;

  return (
    <>
      <div className="flex flex-wrap gap-x-6 border-b border-line px-6 md:px-8" role="group" aria-label="Project details">
        {tabs.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === tab}
            onClick={() => setTab(i)}
            className={`-mb-px rounded-t-md border-b-2 px-0.5 pb-3 pt-1 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 ${
              i === tab ? "border-accent font-medium text-ink" : "border-transparent text-ink-3 hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div key={key} className="px-6 py-6 md:px-8 lg:min-h-0 lg:flex-1 lg:overflow-y-auto [animation:pop-in_0.3s_var(--ease-out-expo)_backwards]">
        {key === "story" ? (
          <div className="flex flex-col gap-6">
            {(
              [
                ["The problem", cs.problem],
                ["What I built", cs.built],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <p className="label !text-ink-3">{k}</p>
                <p className="mt-2 leading-relaxed text-ink-2">{v}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-accent/40 bg-accent/10 p-5">
              <p className="label !text-accent-text">What came of it</p>
              <p className="mt-2 text-lg font-medium leading-snug">{cs.result}</p>
            </div>
            {project.role ? (
              <div className="border-t border-line pt-5">
                <p className="label !text-ink-3">My role</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-3">{project.role}</p>
              </div>
            ) : null}
          </div>
        ) : key === "nums" ? (
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {metrics.map((m) => (
              <div key={m.label} className="bg-bg p-5">
                <dt className="label !text-ink-3">{m.label}</dt>
                <dd className="mt-2 font-display text-2xl font-semibold tracking-tight">{m.value}</dd>
              </div>
            ))}
          </dl>
        ) : key === "flow" && flow ? (
          <Pipeline stages={flow} />
        ) : (
          <ol className="divide-y divide-line">
            {list?.map((item, i) => (
              <li key={item} className="grid grid-cols-[2rem_1fr] gap-x-4 py-4 leading-relaxed text-ink-2 first:pt-0">
                <span className="pt-1 font-mono text-xs text-accent-text">0{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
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
      <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[5fr_7fr] lg:overflow-hidden">
        <Identity key={project.slug} project={project} links={links} />
        <div className="flex min-w-0 flex-col lg:min-h-0">
          <div className="flex shrink-0 items-center justify-between gap-4 px-6 pb-4 pt-5 md:px-8">
            <p className="font-mono text-xs text-ink-3">Project {String(index + 1).padStart(2, "0")} of {String(projects.length).padStart(2, "0")}</p>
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
          <Detail key={project.slug} project={project} />
          <div className="hidden shrink-0 items-center gap-4 border-t border-line px-8 py-4 md:flex">
            <p className="label shrink-0 !text-ink-3">Stack</p>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <TechChip key={t} name={t} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </dialog>
  );
}
