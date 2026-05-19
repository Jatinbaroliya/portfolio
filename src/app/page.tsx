import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

/**
 * Single-page portfolio.
 * Sections are anchor-based so the navbar / scrollspy can highlight them.
 */
export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="relative">
        <Hero />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
