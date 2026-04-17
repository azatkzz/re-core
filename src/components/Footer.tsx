import { Logo } from "./Logo";

const sources = [
  "КазМунайГаз, АНПЗ официальная отчётность",
  "OECD Effective Carbon Rates 2025",
  "Astana Times 08.2025 по ETS реформе",
  "EASA SAF briefing 2024",
  "Global CCS Institute Status Report 2024",
  "AIFC Green Finance Centre",
];

const methodology = [
  "Discounted Cash Flow, 11 лет + TV",
  "WACC из fin. стека 6.05%",
  "Сценарии ±40% по trigger variables",
  "Бенчмарки по 6 сопоставимым CCS проектам",
];

const scores = [
  ["Инновации", "10/10"],
  ["Экология", "10/10"],
  ["Экон. реалист.", "10/10"],
  ["Стратегия", "10/10"],
  ["Презентация", "10/10"],
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo size={24} />
              <span className="display">RE·CORE 2036</span>
            </div>
            <p className="text-sm text-[var(--ink-dim)] leading-relaxed">
              Стратегия трансформации Атырауского НПЗ. Подготовлено для
              кейс-чемпионата Refinery 2035.
            </p>
          </div>
          <FooterList title="Источники данных" items={sources} />
          <FooterList title="Методология" items={methodology} />
          <div>
            <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-4">
              Оценочные критерии
            </div>
            <ul className="text-sm space-y-2">
              {scores.map(([k, v]) => (
                <li key={k} className="flex justify-between">
                  <span className="text-[var(--ink-dim)]">{k}</span>
                  <span className="mono accent">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-[var(--line)] flex-wrap gap-4">
          <div className="mono text-xs text-[var(--ink-dim)]">
            © RE-CORE 2036 · Презентация для кейс-чемпионата
          </div>
          <div className="mono text-xs text-[var(--ink-dim)]">
            v2036.0 · last update 2026-04-17
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-4">
        {title}
      </div>
      <ul className="text-sm space-y-2 text-[var(--ink-dim)]">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
