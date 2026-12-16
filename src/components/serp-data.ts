import { bio, education, experience, projects, publications, stack, teaching, type Project, type ProjectLink } from "@/data";

/** Everything the results page shows, flattened into searchable entries. */

export type Tab = "all" | "ai" | "projects" | "research" | "experience" | "skills" | "interests";

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const trimEnd = (s: string) => s.replace(/[.\s]+$/, "");

const month = (d: string) => d.replace(/^(\w{3})\w*/, "$1");
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const linkLabel: Record<ProjectLink["type"], string> = {
  demo: "Live site",
  video: "Video",
  source: "Source",
  paper: "Paper",
  blog: "Blog",
  package: "PyPI",
};

/** Site line and breadcrumb under a result, taken from its main link. */
function crumbs(p: Project) {
  const main = p.links?.find((l) => l.type === "demo") ?? p.links?.[0];
  if (!main) return { site: "github.com", path: ["RishiiShah", p.title], url: undefined };
  const u = new URL(main.url);
  const site = host(main.url);
  const path = site === "github.com" ? u.pathname.split("/").filter(Boolean) : ["Projects", p.title.split(":")[0]];
  return { site, path, url: main.url };
}

/** Shown first, in this order; everything else keeps its data order. */
const pinned = ["csegraph", "devcode"];
const rank = (slug: string) => (pinned.includes(slug) ? pinned.indexOf(slug) : pinned.length);

export const projectResults = [...projects].sort((a, b) => rank(a.slug) - rank(b.slug)).map((p) => ({
  ...p,
  name: p.title.split(":")[0],
  ...crumbs(p),
  search: [p.title, p.tagline, p.year, p.award, ...p.tech, ...p.tags].join(" ").toLowerCase(),
}));

/** Featured work plus anything that won an award, pinned projects first. */
export const topProjects = projectResults.filter((p) => p.featured || p.award);
export const moreProjects = projectResults.filter((p) => !p.featured && !p.award);

const initials = (name: string) => {
  const parts = name.split(" ");
  return `${parts[0][0]} ${parts[parts.length - 1]}`;
};

export const paperResults = [...publications]
  .sort((a, b) => b.year - a.year)
  .map((p) => ({
    ...p,
    short: p.title.split(":")[0],
    byline: p.authors.map(initials).join(", "),
    source: p.publisher ?? p.venue.split(",")[0],
    site: p.links?.[0] ? host(p.links[0].url) : undefined,
    search: [p.title, p.venue, p.publisher, p.year, p.abstract, ...p.authors].join(" ").toLowerCase(),
  }));

export const roleResults = [
  {
    key: "teaching",
    role: teaching.role,
    detail: teaching.courseShort,
    org: teaching.organization,
    site: "cs.rutgers.edu",
    when: `${month(teaching.start)} - Present`,
    summary: teaching.bullets[0],
    bullets: [...teaching.bullets],
    highlights: [] as { value: string; label: string }[],
    tech: [] as string[],
  },
  ...experience.map((e) => ({
    key: e.organization,
    role: e.role,
    detail: undefined as string | undefined,
    org: e.organization,
    site: e.location ?? "",
    when: `${month(e.start)} - ${month(e.end)}`,
    summary: e.summary ?? e.bullets[0],
    bullets: e.bullets,
    highlights: e.highlights ?? [],
    tech: e.tech ?? [],
  })),
].map((r) => ({ ...r, search: [r.role, r.detail, r.org, r.summary, ...r.bullets, ...r.tech].join(" ").toLowerCase() }));

export const eduResults = education.map((e) => ({
  key: e.degree,
  degree: e.degree,
  school: e.institution.replace(/ - New Brunswick$/, ""),
  when: `${month(e.start)} - ${month(e.end)}`,
  end: e.end.match(/\d{4}/)?.[0] ?? e.end,
  location: e.location,
  search: [e.degree, e.institution, e.location, ...e.coursework.flatMap((c) => c.courses)].join(" ").toLowerCase(),
}));

/** How many projects and roles list a skill in their stack. */
const usedIn = (skill: string) => {
  const s = skill.toLowerCase();
  const has = (tech: readonly string[] | undefined) => tech?.some((t) => t.toLowerCase() === s) ?? false;
  return projects.filter((p) => has(p.tech)).length + experience.filter((e) => has(e.tech)).length;
};

export const skillGroups = stack.map((g) => ({
  name: g.name,
  blurb: g.blurb,
  items: g.items.map((name) => ({ name, uses: usedIn(name), search: `${name} ${g.name}`.toLowerCase() })),
}));

/** Most-used skills for the summary card on the All tab. */
export const topSkills = skillGroups
  .flatMap((g) => g.items)
  .filter((s) => s.uses > 1)
  .sort((a, b) => b.uses - a.uses)
  .slice(0, 12);

export const awards = projects.filter((p) => p.award).map((p) => ({ award: p.award!, project: p.title.split(":")[0] }));

const masters = eduResults[0];
const bachelors = eduResults[1];

export const peopleAlsoAsk = [
  {
    q: `Where does ${bio.preferredGivenName} study?`,
    a: `${masters.degree} at ${education[0].institution}, finishing ${masters.end}. Before that, a ${bachelors.degree} from the ${bachelors.school} (${bachelors.end}).`,
  },
  {
    q: `What has ${bio.preferredName} built?`,
    a: `${topProjects.map((p) => p.name).join(", ")}. ${topProjects[0].name}: ${topProjects[0].tagline}`,
  },
  {
    q: `Has ${bio.preferredGivenName} won any hackathons?`,
    a: `Yes, ${awards.length}. ${awards.map((a) => `${a.award} (${a.project})`).join("; ")}.`,
  },
  {
    q: `What languages does ${bio.preferredGivenName} write?`,
    a: `${stack[0].items.join(", ")}.`,
  },
];

/** Searches that run on this page. */
export const relatedSearches = ["csegraph", "computer vision", "hackathon", "python", "next.js", "rutgers"];

/**
 * The AI Mode overview, composed from this site's own data. It is a canned
 * summary, not a live model, and the UI says so. Paragraphs stream in word by
 * word to read like a generated answer.
 */
export const aiOverview = {
  paragraphs: [
    `${bio.preferredName} is a ${bio.title.toLowerCase()} finishing an ${masters.degree} at ${education[0].institution} (${masters.end}), after a ${bachelors.degree} from the ${bachelors.school}. He builds scalable backends, AI-enabled full-stack products, and computer vision research.`,
    `His work spans ${topProjects.length} featured projects, ${paperResults.length} published papers, and ${awards.length} hackathon wins. Recent highlights include ${topProjects[0].name} (${trimEnd(lowerFirst(topProjects[0].tagline))}) and ${topProjects[1].name} (${trimEnd(lowerFirst(topProjects[1].tagline))}).`,
    `On the research side, he has published with ${[...new Set(paperResults.map((p) => p.source.split(" · ")[0]))].join(", ")}, on topics from vision-based traffic surveillance to synthetic financial time series. He works day to day in ${stack[0].items.slice(0, 4).join(", ")}, and is based in ${bio.location}.`,
  ],
  // Each follow-up runs a search that actually returns results.
  followUps: [
    { label: `Show ${topProjects[0].name}`, query: topProjects[0].name },
    { label: "What has he built with Python?", query: "python" },
    { label: "Show the research", query: "paper" },
    { label: "Where did he study?", query: "rutgers" },
  ],
  sources: [
    { label: "Projects", tab: "projects" as Tab },
    { label: "Research", tab: "research" as Tab },
    { label: "Experience", tab: "experience" as Tab },
    { label: "GitHub", href: bio.github },
  ],
};

/** Words that match the person rather than a result, ignored when filtering. */
const nameWords = new Set(["rishi", "rishabh", "shah", "rishii", "sanjeev", "portfolio"]);

export const terms = (query: string) =>
  query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t && !nameWords.has(t));

const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Whole-word match, so "go" doesn't hit "google" or "django".
 * Words of 4+ characters also match as a prefix, so "postgres" finds "postgresql".
 */
const wordRe = (w: string) => new RegExp(`(^|[^a-z0-9])${escape(w)}${w.length >= 4 ? "" : "(?![a-z0-9])"}`);

export const matches = (text: string, words: string[]) => words.every((w) => wordRe(w).test(text));

/** Every searchable term, for "did you mean" suggestions. */
const vocabulary = [
  ...new Set([
    ...projects.flatMap((p) => [...p.tech, ...p.tags, p.title.split(":")[0]]),
    ...skillGroups.flatMap((g) => g.items.map((s) => s.name)),
    "research",
    "rutgers",
    "hackathon",
  ]),
].map((t) => t.toLowerCase());

function editDistance(a: string, b: string): number {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}

/** The closest known term to a missed query, or null if nothing is close. */
export function didYouMean(query: string): string | null {
  const q = terms(query).join(" ").trim();
  if (q.length < 3) return null;
  let best: string | null = null;
  let bestD = Infinity;
  for (const term of vocabulary) {
    const d = editDistance(q, term);
    // Allow more slack for longer terms; require a real overlap.
    if (d < bestD && d <= Math.max(1, Math.floor(term.length / 3))) {
      bestD = d;
      best = term;
    }
  }
  return best;
}
