type MixRow = {
  label: string;
  before: number;
  after: number;
};

const mix: MixRow[] = [
  { label: "Автобензин / дизель", before: 65, after: 32 },
  { label: "SAF / биокеросин", before: 0, after: 28 },
  { label: "Нефтехимия (бензол, парaксилол)", before: 20, after: 22 },
  { label: "Зелёный H₂ + CO₂ для EOR", before: 0, after: 12 },
  { label: "Прочее (битум, сера, кокс)", before: 15, after: 6 },
];

export function Strategy() {
  return (
    <section id="strategy" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">02</span>
          <h2 className="display text-5xl md:text-7xl">
            Стратегия —<br />
            не закрыть, <span className="accent italic">перестроить</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <p
              className="text-xl leading-relaxed text-[var(--ink-dim)] mb-6"
              style={{ fontWeight: 300 }}
            >
              Полное закрытие НПЗ — это $2–3B списания плюс потеря 1500 рабочих
              мест в моногороде. Строить новый «зелёный» завод — это $5B+ и 8
              лет.
            </p>
            <p className="text-xl leading-relaxed mb-6">
              Наш путь <span className="accent">co-processing</span>: используем
              существующую инфраструктуру АНПЗ и встраиваем в неё четыре модуля.
              Это сохраняет 85% активов и снижает сроки с 8 до 4 лет до первого
              результата.
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="tag">85% инфраструктуры — сохранено</div>
              <div className="tag tag-accent">−93% CO₂ к 2033</div>
            </div>
          </div>

          <div className="card p-8">
            <div className="mono text-xs text-[var(--ink-dim)] mb-6 uppercase tracking-wider">
              Продуктовый микс — трансформация
            </div>
            <div className="space-y-5">
              {mix.map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>{m.label}</span>
                    <span className="mono">
                      <span className="text-[var(--ink-dim)]">
                        {m.before}% →
                      </span>{" "}
                      <span className="accent">{m.after}%</span>
                    </span>
                  </div>
                  <div className="h-2 bg-[var(--line)] rounded-full relative overflow-hidden">
                    {m.before > 0 && (
                      <div
                        className="absolute left-0 top-0 h-full bg-[var(--ink-dim)] opacity-40"
                        style={{ width: `${m.before}%` }}
                      />
                    )}
                    <div
                      className="absolute left-0 top-0 h-full bg-[var(--accent)]"
                      style={{ width: `${m.after}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
