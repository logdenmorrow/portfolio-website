"use client";

import { FileDown, Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation, profile } from "@/data/profile";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 px-2 pt-2 sm:px-5 sm:pt-3" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    }}>
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl border border-white/80 bg-white/95 px-2 py-2 shadow-[0_18px_50px_rgba(91,134,171,0.16)] backdrop-blur-xl lg:gap-3 lg:rounded-full lg:bg-white/72 lg:px-4 lg:py-3">
        <a
          href="#top"
          className="inline-flex min-w-0 items-center gap-2 rounded-full px-1 py-1 text-left transition hover:bg-[var(--surface-soft)] lg:gap-3 lg:px-2"
          onClick={() => setMenuOpen(false)}
          aria-label="Logan Nester portfolio home"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--cyan)] via-white to-[var(--surface-lavender)] font-mono text-sm font-bold text-[var(--cyan-deep)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_22px_rgba(98,201,239,0.22)]">
            LN
          </span>
          <span>
            <span className="block text-sm font-semibold text-[var(--foreground)]">
              Logan Nester
            </span>
            <span className="hidden text-xs text-[var(--ink-muted)] sm:block">
              {profile.role}
            </span>
          </span>
        </a>

        <nav
          className="hidden gap-1 rounded-full bg-[#eef7ff]/75 p-1 lg:flex"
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

        <div className="flex shrink-0 items-center gap-2 px-1">
          <a
            href={profile.resumePath}
            className="grid size-10 place-items-center rounded-full bg-white text-[var(--cyan-deep)] shadow-[0_10px_24px_rgba(91,134,171,0.15)] transition hover:-translate-y-0.5 hover:bg-[var(--surface-soft)]"
            aria-label="View or download resume"
          >
            <FileDown aria-hidden="true" size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hidden size-10 place-items-center rounded-full bg-[var(--foreground)] text-white shadow-[0_10px_24px_rgba(23,32,51,0.2)] transition hover:-translate-y-0.5 hover:bg-[var(--cyan-deep)] sm:grid"
            aria-label="Email Logan Nester"
          >
            <Mail aria-hidden="true" size={18} />
          </a>
          <button id="mobile-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-full bg-[var(--surface-soft)] text-[var(--foreground)] lg:hidden">
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
        <nav id="mobile-navigation" hidden={!menuOpen} aria-label="Mobile navigation" className="absolute inset-x-0 top-full mt-2 rounded-2xl border border-white bg-white p-2 shadow-xl lg:hidden">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface-soft)]">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
