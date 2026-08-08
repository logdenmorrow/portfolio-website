import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [featuredProject, ...supportingProjects] = projects;

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="absolute inset-x-0 top-0 h-24 rounded-b-[50%] bg-white/70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Most of my favorite technical work starts with 'I wonder if I could make this work.'"
        />

        <article
          className="workspace-card workspace-card-float relative overflow-hidden rounded-[2.5rem] bg-white p-5 shadow-[0_30px_90px_rgba(91,134,171,0.16)] sm:p-7 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-8"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="absolute right-8 top-8 hidden rounded-full bg-[var(--surface-pink)] px-4 py-2 text-sm font-semibold text-[var(--ink-soft)] lg:block">
            {featuredProject.status}
          </div>

          <div className="relative">
            <p className="w-fit rounded-full bg-[var(--surface-soft)] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--cyan-deep)]">
              {featuredProject.eyebrow}
            </p>
            <h3 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl">
              {featuredProject.title}
            </h3>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-[var(--ink-soft)]">
              {featuredProject.summary}
            </p>
            <div className="mt-4 max-w-2xl space-y-4 text-base leading-7 text-[var(--ink-muted)]">
              {featuredProject.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="workspace-tags mt-7 flex flex-wrap gap-2">
              {featuredProject.technologies.map((technology) => (
                <span
                  key={technology}
                  className="interactive-tech-pill motion-pill rounded-full bg-[#f5f9ff] px-3 py-2 font-mono text-xs font-medium text-[var(--cyan-deep)] shadow-[inset_0_0_0_1px_rgba(185,216,239,0.72)]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mt-10 min-h-[28rem] lg:mt-0">
            <div className="absolute left-4 top-6 h-64 w-[82%] rotate-[-5deg] rounded-[2rem] bg-gradient-to-br from-[var(--surface-soft)] to-white shadow-[0_24px_60px_rgba(98,201,239,0.18)]" />
            <div className="absolute right-0 top-20 h-64 w-[78%] rotate-[5deg] rounded-[2rem] bg-gradient-to-br from-[var(--surface-lavender)] to-white shadow-[0_24px_60px_rgba(155,140,255,0.14)]" />
            <div className="absolute inset-x-6 top-14 rounded-[2rem] bg-white/86 p-5 shadow-[0_24px_70px_rgba(91,134,171,0.18)] backdrop-blur">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Case study space
              </p>
              <div className="mt-5 space-y-3">
                {featuredProject.futureCaseStudy.map((item, index) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="grid size-8 place-items-center rounded-full bg-[var(--surface-soft)] font-mono text-xs font-semibold text-[var(--cyan-deep)]">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-[var(--foreground)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {supportingProjects.map((project, index) => (
            <div
              key={project.id}
              className={index === 1 ? "lg:translate-y-10" : ""}
            >
              <article
                className="workspace-card workspace-card-float relative h-full overflow-hidden rounded-[2rem] bg-white/78 p-6 shadow-[0_24px_70px_rgba(91,134,171,0.13)] backdrop-blur"
                style={{ animationDelay: `${0.7 + index * 0.55}s` }}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="w-fit rounded-full bg-[var(--surface-lavender)] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--cyan-deep)]">
                      {project.eyebrow}
                    </p>
                    <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                      {project.title}
                    </h3>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--surface-soft)] text-[var(--cyan-deep)]">
                    <ArrowUpRight aria-hidden="true" size={20} />
                  </span>
                </div>

                <p className="mt-5 text-lg leading-7 text-[var(--ink-soft)]">
                  {project.summary}
                </p>
                <div className="mt-3 space-y-3 text-sm leading-7 text-[var(--ink-muted)]">
                  {project.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="workspace-tags mt-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 8).map((technology) => (
                    <span
                      key={technology}
                      className="interactive-tech-pill motion-pill rounded-full bg-[#f7fbff] px-3 py-1.5 text-xs font-medium text-[var(--ink-soft)] shadow-[inset_0_0_0_1px_rgba(217,229,242,0.9)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {project.caution ? (
                  <p className="mt-6 flex gap-2 rounded-[1.25rem] bg-[var(--surface-soft)] p-4 text-xs leading-6 text-[var(--ink-soft)]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[var(--cyan-deep)]"
                      size={16}
                    />
                    <span>{project.caution}</span>
                  </p>
                ) : null}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
