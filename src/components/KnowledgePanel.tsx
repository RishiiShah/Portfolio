import Image from "next/image";
import { bio } from "@/data";
import { DevpostIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { awards, eduResults, roleResults } from "./serp-data";

/* Order fills the grid: big left tile, then top row, then bottom row.
   Wikimedia Commons (CC0); NASA/ESA/CSA/STScI (public domain); Unsplash licence; The Met Open Access (CC0). */
const photos = [
  { src: "/kp/skyline-r34-bayside-blue.jpg", credit: "Nissan Skyline GT-R (R34) in Bayside Blue, the colour of Brian O'Conner's car in Fast & Furious (2009). Photo by 先従隗始, CC0, via Wikimedia Commons" },
  { src: "/kp/carina-nebula.jpg", credit: "Cosmic Cliffs, Carina Nebula. NASA, ESA, CSA, STScI (James Webb Space Telescope)" },
  { src: "/kp/porsche.jpg", credit: "Porsche Panamera Turbo. Photo via Unsplash" },
  { src: "/kp/wheat-field-cypresses.jpg", credit: "Wheat Field with Cypresses, Vincent van Gogh, 1889. The Met, Open Access" },
  { src: "/kp/great-wave.jpg", credit: "The Great Wave off Kanagawa, Katsushika Hokusai, c. 1830. The Met, Open Access" },
];

const profiles = [
  { label: "Email", href: `mailto:${bio.email}`, Icon: MailIcon },
  { label: "LinkedIn", href: bio.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", href: bio.github, Icon: GitHubIcon },
  { label: "Devpost", href: bio.profiles[0], Icon: DevpostIcon },
];

export default function KnowledgePanel() {
  const [current, ...past] = roleResults;
  return (
    <aside className="kp" aria-label={`About ${bio.preferredName}`}>
      <section className="kp-card">
        {/* Photo strip, as on a real knowledge panel. Decorative, so no alt text. */}
        <div className="kp-tiles" aria-hidden>
          {photos.map((p, i) => (
            <div key={p.src} className="kp-tile" title={p.credit}>
              <Image src={p.src} alt="" fill sizes={i === 0 ? "(max-width: 1180px) 50vw, 190px" : "(max-width: 1180px) 25vw, 100px"} loading={i === 0 ? "eager" : "lazy"} />
            </div>
          ))}
        </div>

        <h1 className="kp-name">{bio.preferredName}</h1>
        <p className="kp-role">{bio.title}</p>

        <ul className="kp-profiles">
          {profiles.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label}>
                <span>
                  <Icon />
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="kp-about">{bio.description}</p>

        <dl className="kp-facts">
          <div>
            <dt>Current role</dt>
            <dd>
              {current.role}, {current.org}
            </dd>
          </div>
          <div>
            <dt>Education</dt>
            <dd>
              {eduResults[0].degree}, {eduResults[0].school} ({eduResults[0].end})
            </dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{bio.location}</dd>
          </div>
          <div>
            <dt>Previously</dt>
            <dd>{past.map((r) => r.org).join(", ")}</dd>
          </div>
        </dl>
      </section>

      <section className="kp-card" aria-labelledby="kp-awards">
        <h2 id="kp-awards" className="kp-title">
          Awards
        </h2>
        <ul className="kp-list">
          {awards.map((a) => (
            <li key={a.award}>
              <b>{a.award}</b>
              <span>{a.project}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="kp-card" aria-labelledby="kp-edu">
        <h2 id="kp-edu" className="kp-title">
          Education
        </h2>
        <ul className="kp-list">
          {eduResults.map((e) => (
            <li key={e.key}>
              <b>{e.degree}</b>
              <span>
                {e.school} · {e.end}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
