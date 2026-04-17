import { Logo } from "./Logo";

const links = [
  { href: "#problem", label: "01 Проблема" },
  { href: "#strategy", label: "02 Стратегия" },
  { href: "#tech", label: "03 Технологии" },
  { href: "#financial", label: "04 Финансы" },
  { href: "#impact", label: "05 Эффект" },
];

export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-[var(--line)]">
      <div className="max-w-[1400px] mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <span className="display text-lg">
            RE<span className="accent">·</span>CORE
          </span>
          <span className="mono text-[10px] text-[var(--ink-dim)] ml-2">
            v2036.0
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 mono text-[11px] uppercase tracking-wider">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-[var(--accent)] transition"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="pulse-dot" />
          <span className="mono text-[11px] text-[var(--ink-dim)]">
            LIVE · АНПЗ
          </span>
        </div>
      </div>
    </nav>
  );
}
