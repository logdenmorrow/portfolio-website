import { skillCategoryOrder, skills } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";

const categoryStyles = {
  "Systems & Endpoint Management":
    "bg-[var(--surface-soft)] text-[var(--cyan-deep)]",
  "Deployment & Automation": "bg-white text-[var(--foreground)]",
  "Networking & Infrastructure":
    "bg-[var(--surface-pink)] text-[var(--foreground)]",
  "Self-Hosting & Development":
    "bg-[var(--surface-lavender)] text-[var(--foreground)]",
} as const;

function relationClassNames(ids: string[] | undefined) {
  return ids?.map((id) => `skill-related-${id}`).join(" ") ?? "";
}

export function Skills() {
  return (
    <section id="skills" className="overflow-hidden py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          description="These are the tools and systems I've actually spent time using at work or through my own projects."
        />

        <div className="skill-clusters space-y-8">
          {skillCategoryOrder.map((category, rowIndex) => {
            const categorySkills = skills.filter(
              (skill) => skill.category === category,
            );

            return (
              <div
                key={category}
                className={`skill-cluster flex flex-col gap-4 ${rowIndex % 2 ? "lg:pl-24" : ""}`}
              >
                <h3 className="skill-cluster-heading w-fit rounded-full bg-[var(--foreground)] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-white">
                  {category}
                </h3>
                <div className="skill-cluster-pills flex flex-wrap gap-2 sm:gap-x-5 sm:gap-y-6">
                  {categorySkills.map((skill, index) => (
                    <span
                      key={skill.name}
                      className={`skill-motion-pill ${relationClassNames(skill.relatedProjectIds)} ${relationClassNames(skill.relatedExperienceIds)} rounded-full px-3 py-2 text-sm sm:px-5 sm:py-3 font-semibold shadow-[0_14px_34px_rgba(91,134,171,0.12)] ${categoryStyles[category]}`}
                      style={{ animationDelay: `-${index * 0.7 + rowIndex}s`, animationDuration: `${5 + (index % 5) * 0.6}s` }}
                      title={
                        skill.relatedProjectIds?.length
                          ? `Related project: ${skill.relatedProjectIds.join(", ")}`
                          : undefined
                      }
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
