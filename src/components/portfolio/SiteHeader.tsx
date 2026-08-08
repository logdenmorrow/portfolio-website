import { FileDown, Mail } from "lucide-react";
import { navigation, profile } from "@/data/profile";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 rounded-full border border-white/80 bg-white/72 px-3 py-3 shadow-[0_18px_50px_rgba(91,134,171,0.16)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:pl-4">
        <a
          href="#top"
          className="inline-flex w-fit items-center gap-3 rounded-full px-2 py-1 text-left transition hover:bg-[var(--surface-soft)]"
          aria-label="Logan Nester portfolio home"
        >
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[var(--cyan)] via-white to-[var(--surface-lavender)] font-mono text-sm font-bold text-[var(--cyan-deep)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_22px_rgba(98,201,239,0.22)]">
            LN
          </span>
          <span>
            <span className="block text-sm font-semibold text-[var(--foreground)]">
              Logan Nester
            </span>
            <span className="block text-xs text-[var(--ink-muted)]">
              {profile.role}
            </span>
          </span>
        </a>

        <nav
          className="flex gap-1 overflow-x-auto rounded-full bg-[#eef7ff]/75 p-1"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-[var(--ink-soft)] transition hover:bg-white hover:text-[var(--cyan-deep)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-2 px-1">
          <a
            href={profile.resumePath}
            className="grid size-10 place-items-center rounded-full bg-white text-[var(--cyan-deep)] shadow-[0_10px_24px_rgba(91,134,171,0.15)] transition hover:-translate-y-0.5 hover:bg-[var(--surface-soft)]"
            aria-label="View or download resume"
          >
            <FileDown aria-hidden="true" size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="grid size-10 place-items-center rounded-full bg-[var(--foreground)] text-white shadow-[0_10px_24px_rgba(23,32,51,0.2)] transition hover:-translate-y-0.5 hover:bg-[var(--cyan-deep)]"
            aria-label="Email Logan Nester"
          >
            <Mail aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}
