import { bio, education } from "@/data";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { SplitText } from "@/components/SplitText";
import { Sticker } from "@/components/Sticker";

export function Hero() {
  const ms = education[0];
  return (
    <section id="top" className="relative flex min-h-[100dvh] flex-col overflow-x-clip pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <HeroBackdrop />
      </div>

      <div className="shell relative flex flex-1 flex-col gap-8 py-8 md:py-10">
        <div className="grid flex-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
          <div className="min-w-0">
            <p className="flourish text-[clamp(1.5rem,min(3.2dvw,5dvh),2.75rem)] text-ink-2">
              <span className="intro-write inline-block">Hey there, I&apos;m</span>
            </p>
            <h1 className="mt-4 md:mt-5">
              <span className="display block text-[clamp(3rem,min(11dvw,16dvh),9rem)]">
                <SplitText text="Rishabh" />
                <br />
                <span className="relative inline-block">
                  <SplitText text="Shah" offset={7} />
                  <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.08em] left-0 h-[0.16em] w-full overflow-visible text-accent">
                    <path className="scribble" pathLength={1} d="M3 16 C 50 4, 90 22, 140 11 S 230 6, 297 13" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="intro-up mt-6 font-display text-[clamp(1.15rem,min(2.2dvw,3.6dvh),2rem)] font-medium tracking-tight [--d:0.6s]">
              {bio.title}
            </p>

            <p className="intro-up mt-5 max-w-2xl text-balance text-lg leading-snug text-ink-2 md:mt-6 md:text-xl [--d:0.8s]">
              I solve problems end to end, from a{" "}
              <span className="flourish text-[1.15em] text-accent-text">three-second</span> API to a stroke-consult
              scheduler, and I sweat the details nobody asked about.
            </p>

            <div className="intro-up mt-6 flex flex-wrap items-center gap-3 [--d:0.95s]">
              <a href="#work" className="group inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl border-2 border-ink px-6 font-display font-semibold shadow-[4px_4px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none bg-accent text-accent-ink">
                See the work
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
              </a>
              <a href="#contact" className="group inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl border-2 border-ink px-6 font-display font-semibold shadow-[4px_4px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none bg-bg">
                Say hi
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-3 sm:max-w-md lg:max-w-none lg:flex-col lg:items-start lg:gap-4"
            aria-label="Highlights, drag them around"
          >
            <Sticker rotate={-6} className="intro-slap bg-sun text-base md:text-xl [--d:0.75s]">
              ✦ 2× hackathon winner
            </Sticker>
            <Sticker rotate={4} className="intro-slap bg-cobalt text-base md:text-xl !text-white lg:ml-10 [--d:0.9s]">
              3 papers published
            </Sticker>
            <Sticker rotate={-3} className="intro-slap bg-accent text-lg md:text-2xl lg:ml-3 [--d:1.05s]">
              −86% P95 latency
            </Sticker>
            <Sticker rotate={7} className="intro-slap bg-mint text-base md:text-lg lg:ml-14 [--d:1.2s]">
              TA · Rutgers CS205
            </Sticker>
            <p className="intro-write flourish hidden text-xl text-ink-3 lg:block lg:pl-4 [--d:1.4s]">
              ↖ go on, drag them.
            </p>
          </div>
        </div>

        <div className="intro-up flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-5 text-sm [--d:1.2s]">
          <p className="text-ink-2">
            {ms.degree}, Rutgers · graduating {ms.end} · <span className="text-ink">Open to full-time SWE &amp; ML roles</span>
          </p>
          <ul className="flex items-center gap-6">
            {[
              { label: "GitHub", href: bio.github },
              { label: "LinkedIn", href: bio.linkedin },
              { label: "Email", href: `mailto:${bio.email}` },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex items-center gap-1 text-ink-2 transition-colors hover:text-accent-text"
                >
                  {l.label} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
