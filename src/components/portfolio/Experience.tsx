import { experience } from "@/data/experience";
import { SectionHeading } from "./SectionHeading";
import { TimelineReveal } from "./TimelineReveal";

export function Experience() {
  return (
    <section id="experience" className="bg-white/62 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Work"
          title="Experience"
          description=""
        />

        <TimelineReveal>
          <div className="relative">
            <div className="timeline-line absolute left-4 top-3 hidden h-[calc(100%-1.5rem)] w-1 origin-top rounded-full bg-gradient-to-b from-[var(--cyan)] via-[var(--lavender)] to-[var(--pink)] md:block" />

            <div className="space-y-7 md:pl-14">
              {experience.map((entry) => (
                <article
                  key={`${entry.organization}-${entry.role}-${entry.dates}`}
                  className={`experience-workspace-entry timeline-entry relative rounded-[2rem] bg-white/82 p-6 shadow-[0_22px_70px_rgba(91,134,171,0.12)] ${
                    entry.compact ? "md:ml-10" : ""
                  }`}
                >
                  <span className="timeline-node timeline-node-pulse absolute -left-[3.2rem] top-8 hidden size-8 rounded-full border-4 border-white bg-[var(--cyan)] shadow-[0_10px_22px_rgba(98,201,239,0.28)] md:block" />
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--cyan-deep)]">
                        {entry.organization}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-[var(--foreground)]">
                        {entry.role}
                      </h3>
                      {entry.clientOrSite ? (
                        <p className="mt-1 text-base font-medium text-[var(--ink-soft)]">
                          {entry.clientOrSite}
                        </p>
                      ) : null}
                    </div>
                    <div className="experience-date-chip w-fit rounded-full bg-[var(--surface-soft)] px-4 py-2 text-sm font-medium text-[var(--cyan-deep)]">
                      {entry.dates}
                    </div>
                  </div>

                  {entry.summary ? (
                    <p className="mt-5 max-w-4xl text-base font-medium leading-7 text-[var(--ink-soft)]">
                      {entry.summary}
                    </p>
                  ) : null}

                  {entry.details?.length ? (
                    <div className="mt-5 max-w-4xl space-y-4 text-base leading-7 text-[var(--ink-soft)]">
                      {entry.details.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}

                  {entry.bullets.length ? (
                    <ul
                      className={`mt-5 grid gap-2 text-sm leading-6 text-[var(--ink-muted)] ${
                        entry.compact
                          ? "sm:grid-cols-2 lg:grid-cols-4"
                          : "lg:grid-cols-2"
                      }`}
                    >
                      {entry.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="experience-bullet-dot mt-2 size-1.5 shrink-0 rounded-full bg-[var(--lavender)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </TimelineReveal>
      </div>
    </section>
  );
}
