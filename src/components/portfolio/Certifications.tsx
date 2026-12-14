import { BadgeCheck, Clock3 } from "lucide-react";
import { certifications } from "@/data/certifications";
import { InViewReveal } from "./InViewReveal";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="bg-white/70 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Certifications"
        />

        <InViewReveal className="premium-reveal flex flex-wrap gap-3">
          {certifications.map((certification) => {
            const completed = certification.status === "Completed";
            const Icon = completed ? BadgeCheck : Clock3;

            return (
              <div
                key={certification.name}
                className="certification-chip premium-interactive inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-[0_14px_34px_rgba(91,134,171,0.12)]"
              >
                <Icon
                  aria-hidden="true"
                  className={
                    completed ? "text-[var(--cyan-deep)]" : "text-[var(--lavender)]"
                  }
                  size={20}
                />
                <span className="font-semibold text-[var(--foreground)]">
                  {certification.name}
                </span>
                <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-medium text-[var(--ink-soft)]">
                  {certification.status}
                </span>
              </div>
            );
          })}
        </InViewReveal>
      </div>
    </section>
  );
}
