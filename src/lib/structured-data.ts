import { bio, education, projects, publications, teaching } from "@/data";
import { getSiteUrl, sanitizeForMeta } from "./site";

type JsonLd = Record<string, unknown>;

const OG = "/opengraph-image";

/** The preferred name is primary; the legal and alternate names are aliases. */
function personSchema(site: string): JsonLd {
  return {
    "@type": "Person",
    "@id": `${site}/#person`,
    name: bio.preferredName,
    givenName: bio.preferredGivenName,
    familyName: bio.familyName,
    additionalName: bio.additionalName,
    alternateName: [bio.name, ...bio.alternateNames],
    url: site,
    image: `${site}${OG}`,
    jobTitle: bio.title,
    description: sanitizeForMeta(bio.seoDescription),
    email: `mailto:${bio.email}`,
    sameAs: [bio.github, bio.linkedin, ...bio.profiles].filter(Boolean),
    homeLocation: {
      "@type": "Place",
      name: bio.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Brunswick",
        addressRegion: "NJ",
        addressCountry: "US",
      },
    },
    alumniOf: education.map((edu) => ({ "@type": "CollegeOrUniversity", name: edu.institution })),
    worksFor: { "@type": "Organization", name: teaching.organization },
  };
}

function websiteSchema(site: string): JsonLd {
  return {
    "@type": "WebSite",
    "@id": `${site}/#website`,
    url: site,
    name: `${bio.preferredName} Portfolio`,
    alternateName: bio.name,
    description: sanitizeForMeta(bio.seoDescription),
    inLanguage: "en-US",
    author: { "@id": `${site}/#person` },
    publisher: { "@id": `${site}/#person` },
    about: { "@id": `${site}/#person` },
  };
}

const MONTHS: Record<string, string> = {
  january: "01", february: "02", march: "03", april: "04", may: "05", june: "06",
  july: "07", august: "08", september: "09", october: "10", november: "11", december: "12",
};

function parseMonthYear(s: string): string {
  const m = s.match(/(\w+)\s+(\d{4})/);
  if (!m) return s;
  return `${m[2]}-${MONTHS[m[1].toLowerCase()] ?? "01"}`;
}

function publicationSchemas(site: string): JsonLd[] {
  return publications.map((pub, i) => {
    const primary = pub.links?.find((l) => l.type === "paper" || l.type === "journal")?.url;
    const authors = pub.authors.map((name) =>
      name === bio.name ? { "@id": `${site}/#person` } : { "@type": "Person", name },
    );
    return {
      "@type": "ScholarlyArticle",
      "@id": `${site}/#publication-${i}`,
      headline: pub.title,
      name: pub.title,
      ...(pub.abstract ? { abstract: sanitizeForMeta(pub.abstract) } : {}),
      datePublished: pub.publishedAt ? parseMonthYear(pub.publishedAt) : `${pub.year}`,
      author: authors,
      inLanguage: "en-US",
      ...(primary ? { url: primary, sameAs: [primary] } : {}),
      about: { "@id": `${site}/#person` },
    };
  });
}

function projectSchemas(site: string): JsonLd[] {
  return projects
    .filter((p) => p.links && p.links.length > 0)
    .map((project) => {
      const by = (t: string) => project.links?.find((l) => l.type === t)?.url;
      const source = by("source");
      return {
        "@type": "SoftwareSourceCode",
        "@id": `${site}/#project-${project.slug}`,
        name: project.title,
        description: sanitizeForMeta(project.tagline),
        ...(source ? { codeRepository: source } : {}),
        ...(project.award ? { award: project.award } : {}),
        programmingLanguage: project.tech,
        author: { "@id": `${site}/#person` },
        url: site,
        sameAs: [source, by("demo"), by("video"), by("paper"), by("package")].filter(Boolean),
      };
    });
}

export function buildStructuredData(): string {
  const site = getSiteUrl();
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      personSchema(site),
      websiteSchema(site),
      ...publicationSchemas(site),
      ...projectSchemas(site),
    ],
  });
}
