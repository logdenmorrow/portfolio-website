import { Certifications } from "./Certifications";
import { Experience } from "./Experience";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { ResumeContact } from "./ResumeContact";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { Skills } from "./Skills";

export function PortfolioInterface() {
  return (
    <div className="min-h-screen text-[var(--foreground)]">
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <ResumeContact />
      </main>
      <SiteFooter />
    </div>
  );
}
