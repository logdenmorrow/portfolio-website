import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="px-4 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 rounded-full bg-white/76 px-6 py-4 text-sm text-[var(--ink-muted)] shadow-[0_16px_40px_rgba(91,134,171,0.12)] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold text-[var(--foreground)]">{profile.name}</p>
        <p>{profile.role} / {profile.location}</p>
      </div>
    </footer>
  );
}
