import { ArrowDownRight, FileDown, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { OrbitField } from "./OrbitField";

const focusAreas = [
  "Systems Administration",
  "Infrastructure",
];

const orbitNodes = [
  { label: "SCCM", className: "left-[8%] top-[10%] bg-white" },
  { label: "Active Directory", className: "right-[4%] top-[10%] bg-[var(--surface-soft)]" },
  { label: "Microsoft Intune", className: "left-[2%] top-[25%] bg-[var(--surface-lavender)]" },
  { label: "Microsoft Entra", className: "right-[2%] top-[25%] bg-white" },
  { label: "Cisco CUCM", className: "left-[2%] bottom-[25%] bg-[var(--surface-pink)]" },
  { label: "Microsoft 365", className: "right-[2%] bottom-[25%] bg-[var(--surface-soft)]" },
  { label: "Docker", className: "left-[8%] bottom-[10%] bg-[var(--surface-lavender)]" },
  { label: "Google Admin", className: "right-[4%] bottom-[10%] bg-white" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-12 pt-10 sm:pb-20 sm:pt-16 sm:px-6 lg:px-8">
      <div className="hero-wave hero-wave-blue" aria-hidden="true" />
      <div className="hero-wave hero-wave-pink" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:min-h-[calc(100svh-96px)] lg:gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[var(--ink-soft)] shadow-[0_14px_35px_rgba(91,134,171,0.14)]">
            <MapPin aria-hidden="true" size={16} className="text-[var(--cyan-deep)]" />
            {profile.location}
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-[var(--foreground)] sm:text-7xl lg:text-8xl">
            Logan Nester
          </h1>

          <p className="mt-5 max-w-2xl text-xl leading-8 sm:mt-7 text-[var(--ink-soft)] sm:text-3xl sm:leading-10">
            {profile.summary}
          </p>

          <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-[var(--ink-muted)]">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--cyan-deep)] shadow-[0_10px_24px_rgba(91,134,171,0.12)]"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2 sm:mt-10 sm:gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(23,32,51,0.18)] transition hover:-translate-y-0.5 hover:bg-[var(--cyan-deep)]"
            >
              View Projects
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <a
              href={profile.resumePath}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[var(--foreground)] shadow-[0_18px_40px_rgba(91,134,171,0.14)] transition hover:-translate-y-0.5 hover:text-[var(--cyan-deep)]"
            >
              Resume
              <FileDown aria-hidden="true" size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--surface-lavender)] px-6 text-sm font-semibold text-[var(--foreground)] shadow-[0_18px_40px_rgba(91,134,171,0.1)] transition hover:-translate-y-0.5 hover:text-[var(--cyan-deep)]"
            >
              Contact
              <Mail aria-hidden="true" size={18} />
            </a>
          </div>
        </div>

        <OrbitField nodes={orbitNodes} />
      </div>
    </section>
  );
}
