import { bio, publications } from "@/data";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";

export function Research() {
  const sorted = [...publications].sort((a, b) => b.year - a.year);
  return (
    <section id="research" className="scroll-mt-16 bg-bg-2 py-28 text-ink md:py-40">
      <div className="shell">
        <SectionHead
          index="03"
          title="Ideas, in"
          flourish="print"
          tone="dark"
          note="Computer vision, generative models, and voice interfaces, written up properly."
        />

        <ul className="grid gap-6 lg:grid-cols-3">
          {sorted.map((pub, i) => {
            const link = pub.links?.find((l) => l.type === "paper") ?? pub.links?.[0];
            return (
              <Reveal
                as="li"
                key={pub.title}
                delay={i * 80}
                className="flex h-full flex-col rounded-3xl border-2 border-ink bg-bg p-8 shadow-[5px_5px_0_var(--color-ink)]"
              >
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-ink-3">
                    <span>{pub.publisher ?? "Conference"}</span>
                    <span>{pub.publishedAt ?? pub.year}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-semibold leading-tight tracking-tight">{pub.title}</h3>
                  <p className="mt-4 text-sm text-ink-2">{pub.venue}</p>
                  <p className="mt-6 text-sm text-ink-2">
                    {pub.authors.map((a, j) => (
                      <span key={a}>
                        {a === bio.name ? <strong className="font-semibold text-ink">{a}</strong> : a}
                        {j < pub.authors.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                  <div className="mt-auto pt-8">
                    {link ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-accent h-10 px-4 text-sm"
                      >
                        Read the paper ↗
                      </a>
                    ) : (
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-3">In print</span>
                    )}
                  </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
