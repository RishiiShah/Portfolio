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

      <div className="shell relative flex flex-1 flex-col justify-center gap-10 py-12 md:gap-12 md:py-16 md:pb-20">
        <div className="relative grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="flourish text-[clamp(1.75rem,3.5dvw,3rem)] text-ink-2">
              <span className="intro-write inline-block">Hey there, I&apos;m</span>
            </p>
            <h1 className="mt-8 md:mt-10">
              <span className="display block text-[clamp(3.25rem,min(13dvw,22dvh),11rem)]">
                <SplitText text="Rishabh" />
                <br />
                <SplitText text="Shah" offset={7} />
              </span>
            </h1>
            <p className="intro-up mt-6 font-display text-[clamp(1.25rem,2.4dvw,2.25rem)] font-medium tracking-tight text-ink-2 [--d:0.6s]">
              {bio.title}
            </p>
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

        <div className="intro-up grid gap-6 md:grid-cols-12 md:items-end md:gap-8 [--d:0.9s]">
          <p className="text-balance text-xl leading-snug md:col-span-6 md:text-2xl">
            I solve problems end to end, from a{" "}
            <span className="flourish text-[1.15em] text-accent-text">three-second</span> API to a
            stroke-consult scheduler, and I sweat the details nobody asked about.
          </p>
          <p className="text-ink-2 md:col-span-3 md:col-start-7">
            {ms.degree} at Rutgers, graduating {ms.end}. Open to full-time SWE &amp; ML roles.
          </p>
          <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:col-start-10 md:justify-end">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl border-2 border-ink bg-accent px-6 font-display font-semibold text-accent-ink shadow-[4px_4px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none"
            >
              See the work
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl border-2 border-ink bg-bg px-6 font-display font-semibold shadow-[4px_4px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none"
            >
              Say hi
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>

        <div className="intro-up flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-5 text-sm [--d:1.2s]">
          <p className="label !text-ink-3">{bio.location}</p>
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
