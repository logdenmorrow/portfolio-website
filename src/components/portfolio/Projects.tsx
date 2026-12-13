import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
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
          className="workspace-card workspace-card-float grid items-start gap-8 overflow-hidden rounded-[2.5rem] bg-white p-5 shadow-[0_30px_90px_rgba(91,134,171,0.16)] sm:p-7 lg:grid-cols-[1fr_1fr]"
          style={{ animationDelay: "0.15s" }}
        >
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
          </div>
          <figure>
            <a href="/narrow-path-today.jpg" target="_blank" rel="noopener noreferrer" className="block rounded-lg focus-visible:outline-2">
              <Image
                src="/narrow-path-today.jpg"
                alt="The Narrow Path Today page showing the daily reading, task progress, and Scripture reflection"
                width={1280}
                height={850}
                unoptimized
                className="h-auto w-full rounded-lg border border-[var(--line)]"
              />
            </a>
            <figcaption className="mt-2 text-sm text-[var(--ink-muted)]">The Narrow Path / Today</figcaption>
          </figure>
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

              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
