import { bio } from "@/data";
import { techIcons } from "@/data/tech-icons";
import { ChevronIcon, SearchIcon, type GitHubIcon } from "./Icons";
import {
  eduResults,
  linkLabel,
  paperResults,
  peopleAlsoAsk,
  projectResults,
  relatedSearches,
  roleResults,
  skillGroups,
} from "./serp-data";

type ProjectR = (typeof projectResults)[number];
type PaperR = (typeof paperResults)[number];
type RoleR = (typeof roleResults)[number];
type EduR = (typeof eduResults)[number];

/** Round site badge: first letter of the site, coloured by a hash of its name. */
function Favicon({ name }: { name: string }) {
  const hues = ["var(--g-blue)", "var(--g-red)", "var(--g-green)", "var(--g-yellow)", "#7b61ff", "#00897b"];
  const i = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % hues.length;
  return (
    <span className="favicon" aria-hidden style={{ color: hues[i] }}>
      {name[0].toUpperCase()}
    </span>
  );
}

function Source({ name, site, path }: { name: string; site: string; path: string[] }) {
  return (
    <div className="source">
      <Favicon name={name} />
      <div>
        <p className="source-name">{name}</p>
        <p className="source-url">
          {site}
          {path.map((p) => (
            <span key={p}> › {p}</span>
          ))}
        </p>
      </div>
    </div>
  );
}

export function Chips({
  items,
}: {
  items: { label: string; href: string; Icon: typeof GitHubIcon; tone: "red" | "blue" | "dark" | "teal" }[];
}) {
  return (
    <ul className="chips">
      {items.map(({ label, href, Icon, tone }) => (
        <li key={label}>
          <a href={href} className={`chip chip-${tone}`}>
            <Icon />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Shields.io-style two-part badge. */
function Badge({ label, value }: { label: string; value: string }) {
  return (
    <span className="badge">
      <span>{label}</span>
      <b>{value}</b>
    </span>
  );
}

export function Role({ r, full }: { r: RoleR; full?: boolean }) {
  return (
    <article className="result">
      <Source name={r.org} site={r.site} path={["Experience", r.role]} />
      <h3 className="result-title">
        {r.role}
        {r.detail ? `, ${r.detail}` : ""} - {r.org}
      </h3>
      <p className="when">{r.when}</p>
      {r.highlights.length > 0 && (
        <p className="badges">
          {r.highlights.map((h) => (
            <Badge key={h.label} label={h.label} value={h.value} />
          ))}
        </p>
      )}
      {full ? (
        <ul className="bullets">
          {r.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : (
        <p className="snippet">{r.summary}</p>
      )}
      {full && r.tech.length > 0 && (
        <p className="stack">
          <b>Stack:</b> {r.tech.join(", ")}
        </p>
      )}
    </article>
  );
}

export function Project({ p }: { p: ProjectR }) {
  return (
    <article className="result">
      <Source name={p.site} site={p.site} path={p.path} />
      <h3 className="result-title">{p.url ? <a href={p.url}>{p.name}</a> : p.name}</h3>
      <p className="snippet">
        <span className="date">{p.year} · </span>
        {p.tagline}
      </p>
      {p.award && <p className="award">{p.award}</p>}
      <p className="stack">
        <b>Stack:</b> {p.tech.slice(0, 6).join(", ")}
      </p>
      <p className="sitelinks">
        {p.links?.map((l) => (
          <a key={l.url} href={l.url}>
            {linkLabel[l.type]}
          </a>
        ))}
        {p.caseStudy && (
          <button
            className="sitelink-toggle"
            aria-expanded={false}
            onClick={(e) => {
              const panel = e.currentTarget.closest("article")!.querySelector(".cached") as HTMLElement;
              const open = panel.hasAttribute("hidden");
              panel.toggleAttribute("hidden", !open);
              e.currentTarget.setAttribute("aria-expanded", String(open));
              e.currentTarget.textContent = open ? "Hide details" : "Details";
            }}
          >
            Details
          </button>
        )}
      </p>
      {p.caseStudy && (
        <div className="cached" hidden>
          <div>
            <span className="cached-k">Problem</span>
            <p>{p.caseStudy.problem}</p>
          </div>
          <div>
            <span className="cached-k">Built</span>
            <p>{p.caseStudy.built}</p>
          </div>
          <div>
            <span className="cached-k">Result</span>
            <p>{p.caseStudy.result}</p>
          </div>
        </div>
      )}
    </article>
  );
}

export function Paper({ p, full }: { p: PaperR; full?: boolean }) {
  const href = p.links?.[0]?.url;
  return (
    <article className="result paper">
      {p.site && <Source name={p.source} site={p.site} path={["Research", String(p.year)]} />}
      <h3 className="result-title">{href ? <a href={href}>{p.short}</a> : p.short}</h3>
      <p className="scholar-meta">
        {p.byline} - {p.venue.split(" · ")[0]}, {p.year}
      </p>
      {p.abstract && <p className={full ? "snippet" : "snippet clamp"}>{p.abstract}</p>}
    </article>
  );
}

export function Scholar({ papers, query, onMore }: { papers: PaperR[]; query: string; onMore: () => void }) {
  return (
    <section className="card scholar" aria-labelledby="scholar">
      <h2 id="scholar" className="card-title">
        Scholarly articles for <i>{query}</i>
      </h2>
      <ul>
        {papers.map((p) => (
          <li key={p.title}>
            {p.links?.[0] ? <a href={p.links[0].url}>{p.short}</a> : p.short}
            <span>
              {" "}
              - {p.byline.split(", ").length > 3 ? `${p.byline.split(", ").slice(0, 3).join(", ")}…` : p.byline} - {p.source},{" "}
              {p.year}
            </span>
          </li>
        ))}
      </ul>
      <button className="card-more" onClick={onMore}>
        All research <span aria-hidden>→</span>
      </button>
    </section>
  );
}

export function PeopleAlsoAsk() {
  return (
    <section className="paa" aria-labelledby="paa">
      <h2 id="paa" className="block-title">
        People also ask
      </h2>
      {peopleAlsoAsk.map(({ q, a }) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronIcon />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}

export function More({ projects, onMore }: { projects: ProjectR[]; onMore: () => void }) {
  return (
    <section aria-labelledby="more">
      <h2 id="more" className="block-title">
        Other projects
      </h2>
      <ul className="tiles">
        {projects.map((p) => (
          <li key={p.slug}>
            {p.url ? <a href={p.url}>{p.name}</a> : <span className="tile-title">{p.name}</span>}
            <p>{p.tagline}</p>
          </li>
        ))}
      </ul>
      <button className="card-more" onClick={onMore}>
        All projects <span aria-hidden>→</span>
      </button>
    </section>
  );
}

export function Education({ schools }: { schools: EduR[] }) {
  return (
    <section aria-labelledby="edu">
      <h2 id="edu" className="block-title">
        Education
      </h2>
      {schools.map((s) => (
        <article key={s.key} className="result">
          <Source name={s.school} site={s.location} path={["Education"]} />
          <h3 className="result-title">
            {s.degree} - {s.school}
          </h3>
          <p className="when">{s.when}</p>
        </article>
      ))}
    </section>
  );
}

type Skill = (typeof skillGroups)[number]["items"][number];

/** A skill chip; clicking it searches for the work that uses it. */
function SkillChip({ s, onSearch }: { s: Skill; onSearch: (q: string) => void }) {
  const icon = techIcons[s.name];
  return (
    <li>
      <button
        className="skill"
        onClick={() => onSearch(`${bio.preferredName.toLowerCase()} ${s.name.toLowerCase()}`)}
        title={s.uses ? `In the stack of ${s.uses} ${s.uses === 1 ? "project or role" : "projects and roles"}` : `Search for ${s.name}`}
      >
        {icon ? (
          // eslint-disable-next-line @next/next/no-img-element -- 16px static SVG; next/image can't optimize SVG and adds overhead
          <img className="skill-logo" src={icon.src} alt="" width={16} height={16} loading="lazy" />
        ) : (
          /* No official logo for this one (a concept, not a product): use its initial. */
          <span className="skill-logo skill-logo-text" aria-hidden>
            {s.name[0]}
          </span>
        )}
        {s.name}
        {s.uses > 0 && <span className="skill-uses">{s.uses}</span>}
      </button>
    </li>
  );
}

/** Summary card on the All tab: the most-used skills. */
export function SkillsCard({
  skills,
  sub = "Most used across projects and roles",
  onSearch,
  onMore,
}: {
  skills: Skill[];
  sub?: string;
  onSearch: (q: string) => void;
  onMore: () => void;
}) {
  return (
    <section className="card skills-card" aria-labelledby="skills-card">
      <h2 id="skills-card" className="card-title">
        Skills
      </h2>
      <p className="card-sub">{sub}</p>
      <ul className="skills">
        {skills.map((s) => (
          <SkillChip key={s.name} s={s} onSearch={onSearch} />
        ))}
      </ul>
      <button className="card-more" onClick={onMore}>
        All skills <span aria-hidden>→</span>
      </button>
    </section>
  );
}

/** The Skills tab: every group, filtered by the current search. */
export function Skills({ groups, onSearch }: { groups: typeof skillGroups; onSearch: (q: string) => void }) {
  return (
    <>
      {groups.map((g) => (
        <section key={g.name} className="skill-group" aria-labelledby={`sg-${g.name}`}>
          <h2 id={`sg-${g.name}`} className="skill-group-title">
            {g.name}
          </h2>
          <p className="skill-group-blurb">{g.blurb}</p>
          <ul className="skills">
            {g.items.map((s) => (
              <SkillChip key={s.name} s={s} onSearch={onSearch} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export function Related({ onSearch }: { onSearch: (q: string) => void }) {
  return (
    <section className="related" aria-labelledby="related">
      <h2 id="related" className="block-title">
        Related searches
      </h2>
      <ul>
        {relatedSearches.map((q) => (
          <li key={q}>
            <button onClick={() => onSearch(`${bio.preferredName.toLowerCase()} ${q}`)}>
              <SearchIcon />
              <span>
                {bio.preferredName.toLowerCase()} <b>{q}</b>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
