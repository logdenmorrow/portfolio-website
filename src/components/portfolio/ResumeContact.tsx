import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { InViewReveal } from "./InViewReveal";
import { SectionHeading } from "./SectionHeading";

export function ResumeContact() {
  return (
    <section
      id="resume"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <InViewReveal className="premium-reveal grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="premium-panel rounded-[2.5rem] bg-white/82 p-5 sm:p-7 shadow-[0_28px_80px_rgba(91,134,171,0.14)]">
            <SectionHeading
              eyebrow="Resume"
              title="Want the one-page version?"
              description="Download my PDF resume."
            />
            <a
              href={profile.resumePath}
              className="premium-link inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(23,32,51,0.18)] transition hover:-translate-y-0.5 hover:bg-[var(--cyan-deep)]"
            >
              <FileDown aria-hidden="true" size={18} />
              Download Resume
            </a>
          </div>

          <div
            id="contact"
            className="premium-panel rounded-[3rem] bg-gradient-to-br from-white via-[#f7fcff] to-[var(--surface-lavender)] p-5 sm:p-7 shadow-[0_30px_90px_rgba(91,134,171,0.16)]"
          >
            <SectionHeading
              eyebrow="Contact"
              title="I'd love to talk."
              description="If you want to talk about a job, one of my projects, or just IT in general, feel free to call, text, or email me."
            />

            <address className="not-italic">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="premium-link inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-semibold text-[var(--foreground)] shadow-[0_14px_34px_rgba(91,134,171,0.12)] transition hover:-translate-y-0.5 hover:text-[var(--cyan-deep)]"
                >
                  <Mail aria-hidden="true" size={18} />
                  Email Me
                </a>
                <a
                  href="tel:+15132898453"
                  className="premium-link inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-semibold text-[var(--foreground)] shadow-[0_14px_34px_rgba(91,134,171,0.12)] transition hover:-translate-y-0.5 hover:text-[var(--cyan-deep)]"
                >
                  <Phone aria-hidden="true" size={18} />
                  Call / Text
                </a>
                <a
                  href={profile.resumePath}
                  className="premium-link inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-semibold text-[var(--foreground)] shadow-[0_14px_34px_rgba(91,134,171,0.12)] transition hover:-translate-y-0.5 hover:text-[var(--cyan-deep)]"
                >
                  <FileDown aria-hidden="true" size={18} />
                  Download Resume
                </a>
              </div>
            </address>

            <div className="mt-6 break-words space-y-2 text-sm leading-6 text-[var(--ink-muted)]">
              <p>
                Email:{" "}
                <a className="font-medium text-[var(--foreground)]" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </p>
              <p>
                Phone:{" "}
                <a className="font-medium text-[var(--foreground)]" href="tel:+15132898453">
                  {profile.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin aria-hidden="true" size={16} />
                {profile.location}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-[var(--ink-muted)]">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="premium-link rounded-full bg-white/72 px-4 py-2 shadow-[inset_0_0_0_1px_rgba(217,229,242,0.85)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </InViewReveal>
      </div>
    </section>
  );
}
