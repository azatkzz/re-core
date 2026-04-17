const phases = [
  {
    period: "2026 — 2028 · ФАЗА 1",
    title: "Проектирование + цифровой хаб + пилот SAF",
    body: "Запуск Re-Core Hub — 137 сенсоров. Ревамп установки гидроочистки керосина. Первый промышленный SAF к концу 2028. Параллельно — эмиссия первого транша зелёных облигаций через AIX.",
    tags: ["$220M освоено", "SAF: 55 kт/г", "CO₂ −8%"],
  },
  {
    period: "2029 — 2032 · ФАЗА 2",
    title: "Масштабирование CCS и зелёного H₂",
    body: "Амин-абсорбер на SMR выходит на 70% мощности. PEM-электролизёр 50 МВт начинает работу от ветропарка. SAF — 220 kт/год. Первая партия CO₂ поставлена на EOR в Тенгиз.",
    tags: ["$240M освоено", "CO₂ −62%", "EBITDA +$100M"],
  },
  {
    period: "2033 — 2036 · ФАЗА 3",
    title: "Полный ramp + статус Net Zero-ready",
    body: "Все четыре модуля на 100% мощности. Абатмент 1.30 MtCO₂/год (93% от базы). Окупаемость достигнута в 2033. Net Zero-ready сертификация по ISO 14064 + CBI. Статус РК как регионального хаба низкоуглеродного топлива.",
    tags: ["Break-even 2033", "CO₂ −93%", "NPV $2.04B"],
    accent: true,
  },
];

export function Roadmap() {
  return (
    <section className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">04</span>
          <h2 className="display text-5xl md:text-7xl">
            Roadmap 2026 → 2036
          </h2>
        </div>

        <div className="relative pl-8 border-l border-[var(--line-strong)]">
          {phases.map((p, i) => (
            <div
              key={p.period}
              className={`timeline-node ${
                i < phases.length - 1 ? "pb-16" : ""
              }`}
            >
              <div className="mono text-sm accent mb-2">{p.period}</div>
              <h3 className="display text-2xl mb-3">{p.title}</h3>
              <p className="text-[var(--ink-dim)] max-w-2xl mb-4">{p.body}</p>
              <div className="flex gap-3 flex-wrap">
                {p.tags.map((t, j) => (
                  <span
                    key={t}
                    className={`tag ${p.accent && j === 0 ? "tag-accent" : ""}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
