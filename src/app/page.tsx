import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Research } from "@/components/sections/Research";
import { Toolkit } from "@/components/sections/Toolkit";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="fixed left-4 top-4 z-[100] -translate-y-16 rounded-lg bg-accent px-4 py-2 font-medium text-accent-ink opacity-0 transition-[transform,opacity] focus:translate-y-0 focus:opacity-100 focus:outline-none"
      >
        Skip to work
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Research />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
