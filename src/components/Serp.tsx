"use client";

import { useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { bio } from "@/data";
import { useSpeech } from "./useSpeech";
import {
  AllIcon,
  BriefcaseIcon,
  InterestsIcon,
  SkillsIcon,
  SparkIcon,
  CloseIcon,
  CodeIcon,
  DevpostIcon,
  GitHubIcon,
  LensIcon,
  LinkedInIcon,
  MailIcon,
  MicIcon,
  PaperIcon,
  SearchIcon,
} from "./Icons";
import AccountMenu from "./AccountMenu";
import AiMode from "./AiMode";
import KnowledgePanel from "./KnowledgePanel";
import { Chips, Education, More, PeopleAlsoAsk, Project, Related, Role, Scholar, Paper, Skills, SkillsCard } from "./Results";
import {
  didYouMean,
  eduResults,
  matches,
  moreProjects,
  paperResults,
  projectResults,
  roleResults,
  skillGroups,
  terms,
  topSkills,
  topProjects,
  type Tab,
} from "./serp-data";

const DEFAULT_QUERY = bio.preferredName.toLowerCase();

const tabs: { id: Tab; label: string; Icon: typeof AllIcon }[] = [
  { id: "ai", label: "AI Mode", Icon: SparkIcon },
  { id: "all", label: "All", Icon: AllIcon },
  { id: "projects", label: "Projects", Icon: CodeIcon },
  { id: "research", label: "Research", Icon: PaperIcon },
  { id: "experience", label: "Experience", Icon: BriefcaseIcon },
  { id: "skills", label: "Skills", Icon: SkillsIcon },
  { id: "interests", label: "Interests", Icon: InterestsIcon },
];

/** Google's letter colours, cycled over the name. */
const logoColors = ["var(--g-blue)", "var(--g-red)", "var(--g-yellow)", "var(--g-blue)", "var(--g-green)", "var(--g-red)"];

export default function Serp() {
  const [draft, setDraft] = useState(DEFAULT_QUERY);
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [tab, setTab] = useState<Tab>("all");

  // Voice search: live transcript fills the box, the final result runs a search.
  const speech = useSpeech({
    onResult: (text) => setDraft(text),
    onFinal: (text) => run(text.toLowerCase(), tab === "interests" ? "all" : tab),
  });

  const words = terms(query);
  const filtered = words.length > 0;
  const keep = <T extends { search: string }>(list: T[]) => list.filter((x) => matches(x.search, words));

  const projects = keep(projectResults);
  const papers = keep(paperResults);
  const roles = keep(roleResults);
  const schools = keep(eduResults);
  const groups = skillGroups.map((g) => ({ ...g, items: keep(g.items) })).filter((g) => g.items.length > 0);
  const skills = groups.flatMap((g) => g.items);

  const counts: Record<Tab, number> = {
    all: projects.length + papers.length + roles.length + schools.length + skills.length,
    projects: projects.length,
    research: papers.length,
    experience: roles.length + schools.length,
    skills: skills.length,
    interests: 0,
    ai: 0,
  };
  const count = counts[tab];
  const suggestion = count === 0 && filtered ? didYouMean(query) : null;
  // "I'm Feeling Lucky": the top project's live site, or its first link.
  const luckyUrl = topProjects[0]?.url ?? topProjects[0]?.links?.[0]?.url;

  const run = (q: string, t: Tab = "all") => {
    setDraft(q);
    setQuery(q);
    setTab(t);
    window.scrollTo({ top: 0 });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(draft.trim() || DEFAULT_QUERY, tab);
  };

  // Arrow keys move between tabs (ARIA tablist pattern); Home/End jump to ends.
  const onTabKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const i = tabs.findIndex((t) => t.id === tab);
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : e.key === "ArrowRight" ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
    const id = tabs[next].id;
    run(query, id);
    requestAnimationFrame(() => document.getElementById(`tab-${id}`)?.focus());
  };

  return (
    <>
      <header className="top">
        <div className="top-row">
          <a href="#" className="logo" aria-label={`${bio.preferredName}, home`} onClick={(e) => (e.preventDefault(), run(DEFAULT_QUERY))}>
            {[...bio.preferredGivenName].map((ch, i) => (
              <span key={i} style={{ color: logoColors[i % logoColors.length] }}>
                {ch}
              </span>
            ))}
          </a>

          <form className="search" role="search" onSubmit={submit}>
            <label htmlFor="q" className="sr-only">
              Search {bio.preferredGivenName}&apos;s work
            </label>
            <input
              id="q"
              name="q"
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
            {draft && (
              <button type="button" className="search-clear" aria-label="Clear search" onClick={() => setDraft("")}>
                <CloseIcon />
              </button>
            )}
            <span className="search-sep" aria-hidden />
            <span className="search-deco">
              {speech.supported ? (
                <button
                  type="button"
                  className={`mic-btn${speech.listening ? " listening" : ""}`}
                  aria-label={speech.listening ? "Stop voice search" : "Search by voice"}
                  aria-pressed={speech.listening}
                  onClick={() => (speech.listening ? speech.stop() : speech.start())}
                >
                  <MicIcon className="mic" />
                </button>
              ) : (
                <MicIcon className="mic" aria-hidden />
              )}
              <LensIcon className="lens" aria-hidden />
            </span>
            <button type="submit" className="search-go" aria-label="Search">
              <SearchIcon />
            </button>
          </form>

          <nav className="top-links" aria-label="Profiles">
            <a href={`mailto:${bio.email}`} aria-label="Email" className="top-icon">
              <MailIcon />
            </a>
            <a href={bio.github} aria-label="GitHub" className="top-icon">
              <GitHubIcon />
            </a>
            <AccountMenu />
          </nav>
        </div>

        <div className="tabs" role="tablist" aria-label="Result types" onKeyDown={onTabKey}>
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls="results"
              tabIndex={tab === id ? 0 : -1}
              className="tab"
              onClick={() => run(query, id)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="page" data-tab={tab}>
        <KnowledgePanel />

        <main key={`${tab}:${query}`} id="results" className="results" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {tab !== "interests" && tab !== "ai" && (
            <div className="stats-row">
              <p className="stats">
                About {count} result{count === 1 ? "" : "s"} ({(0.18 + (count % 7) / 100).toFixed(2)} seconds)
              </p>
              {tab === "all" && !filtered && luckyUrl && (
                <a className="lucky" href={luckyUrl}>
                  I&apos;m Feeling Lucky
                </a>
              )}
            </div>
          )}

          {tab === "ai" && <AiMode onSearch={(q) => run(q)} onTab={(t) => run(query, t)} />}

          {tab === "interests" && (
            <div className="under-construction" role="status">
              <span className="uc-badge">Beta</span>
              <h2>Interests</h2>
              <p>Build in progress.</p>
            </div>
          )}

          {tab !== "interests" && tab !== "ai" && count === 0 && (
            <div className="empty">
              {suggestion && (
                <p className="did-you-mean">
                  Did you mean{" "}
                  <button className="text-link" onClick={() => run(`${DEFAULT_QUERY} ${suggestion}`, tab)}>
                    {suggestion}
                  </button>
                  ?
                </p>
              )}
              <p>
                Your search - <b>{query}</b> - did not match any of {bio.preferredGivenName}&apos;s{" "}
                {tab === "all" ? "work" : tabs.find((t) => t.id === tab)!.label.toLowerCase()}.
              </p>
              <p>Suggestions:</p>
              <ul>
                <li>Try a technology, like &ldquo;python&rdquo; or &ldquo;postgresql&rdquo;.</li>
                <li>
                  <button className="text-link" onClick={() => run(DEFAULT_QUERY, tab)}>
                    Search for {DEFAULT_QUERY}
                  </button>{" "}
                  instead.
                </li>
              </ul>
            </div>
          )}

          {tab === "all" && !filtered && (
            <>
              <section className="result sponsored" aria-label="Contact">
                <p className="ad">Sponsored</p>
                <p className="site-plain">
                  linkedin.com/in/rishabh-shah1
                </p>
                <h2 className="result-title">
                  <a href={bio.linkedin}>Connect with {bio.preferredName}</a>
                </h2>
                <Chips
                  items={[
                    { label: "Email", href: `mailto:${bio.email}`, Icon: MailIcon, tone: "red" },
                    { label: "LinkedIn", href: bio.linkedin, Icon: LinkedInIcon, tone: "blue" },
                    { label: "GitHub", href: bio.github, Icon: GitHubIcon, tone: "dark" },
                    { label: "Devpost", href: bio.profiles[0], Icon: DevpostIcon, tone: "teal" },
                  ]}
                />
              </section>

              {roles.map((r) => (
                <Role key={r.key} r={r} />
              ))}

              <h2 className="block-title">Featured projects</h2>
              {topProjects.map((p) => (
                <Project key={p.slug} p={p} />
              ))}

              <Scholar papers={papers} query={query} onMore={() => run(query, "research")} />
              <SkillsCard skills={topSkills} onSearch={(q) => run(q)} onMore={() => run(query, "skills")} />
              <PeopleAlsoAsk />
              <More projects={moreProjects} onMore={() => run(query, "projects")} />
              <Related onSearch={(q) => run(q)} />
            </>
          )}

          {tab === "all" && filtered && (
            <>
              {roles.map((r) => (
                <Role key={r.key} r={r} />
              ))}
              {projects.map((p) => (
                <Project key={p.slug} p={p} />
              ))}
              {papers.map((p) => (
                <Paper key={p.title} p={p} />
              ))}
              {schools.length > 0 && <Education schools={schools} />}
              {skills.length > 0 && <SkillsCard skills={skills} sub="Matching skills" onSearch={(q) => run(q)} onMore={() => run(query, "skills")} />}
              {count > 0 && <Related onSearch={(q) => run(q)} />}
            </>
          )}

          {tab === "projects" && projects.map((p) => <Project key={p.slug} p={p} />)}

          {tab === "skills" && <Skills groups={groups} onSearch={(q) => run(q)} />}

          {tab === "research" && papers.map((p) => <Paper key={p.title} p={p} full />)}

          {tab === "experience" && (
            <>
              {roles.map((r) => (
                <Role key={r.key} r={r} full />
              ))}
              {schools.length > 0 && <Education schools={schools} />}
            </>
          )}
        </main>

      </div>

      <footer className="foot">
        <p className="foot-place">
          <b>{bio.location}</b> · Based on where {bio.preferredGivenName} lives
        </p>
        <div className="foot-links">
          <span>© {bio.preferredName}</span>
          <nav aria-label="Footer">
            <a href={`mailto:${bio.email}`}>Email</a>
            <a href={bio.github}>GitHub</a>
            <a href={bio.linkedin}>LinkedIn</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
