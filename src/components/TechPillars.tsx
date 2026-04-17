import { LiveHub } from "./LiveHub";

type Metric = { label: string; value: string };

type Pillar = {
  n: string;
  capex: string;
  title: string;
  body: string;
  metrics: Metric[];
  note: string;
};

const pillars: Pillar[] = [
  {
    n: "01",
    capex: "$140M",
    title: "CCS — улавливание CO₂",
    body: "Амин-абсорбционные установки на выходе паровой установки риформинга метана (SMR) и главной трубе FCC. Уловленный CO₂ — 30% на EOR в Тенгиз/Кашаган, 70% — в соляные формации Западного Казахстана.",
    metrics: [
      { label: "Мощность", value: "0.80 Mt/г" },
      { label: "CAPEX/т", value: "$175" },
      { label: "Готовность", value: "2031" },
    ],
    note: "Бенчмарк: Santos Moomba $136/т, Aramco Jubail $167/т. Наш таргет — $175/т с учётом транспорта до EOR.",
  },
  {
    n: "02",
    capex: "$130M",
    title: "SAF Co-processing",
    body: "Ревамп действующей установки гидроочистки керосина под совместную переработку растительных масел и UCO. Не новый завод — модернизация с использованием 85% существующих резервуаров, колонн и трубопроводов.",
    metrics: [
      { label: "SAF объём", value: "220 kт/г" },
      { label: "Премия", value: "+$280/т" },
      { label: "Старт", value: "2028" },
    ],
    note: "Сырьё: UCO из Казахстана + Узбекистана (кластер ресторанов Алматы/Астана), рапсовое масло из Костанайской области, техжиры.",
  },
  {
    n: "03",
    capex: "$120M",
    title: "Зелёный H₂ + электрификация",
    body: "PEM-электролизёр 50 МВт на энергии от ветропарка Западный Казахстан. Заменяет часть водорода от SMR, убирает CO₂ из процесса гидроочистки. Плюс электрификация вспомогательных печей через GTPP 154 МВт (уже запланирован КМГ).",
    metrics: [
      { label: "H₂ зелёный", value: "8 kт/г" },
      { label: "Доля H₂", value: "40%" },
      { label: "CO₂ эконом.", value: "0.25 Mt/г" },
    ],
    note: "Партнёр: Air Liquide (уже работает с КМГ в Павлодаре), сетевое присоединение через КЕГОК.",
  },
  {
    n: "04",
    capex: "$60M",
    title: "Re-Core Hub — цифровая платформа",
    body: "137 IIoT-сенсоров мониторинга воздуха, воды, выбросов. Predictive maintenance на ML. Замкнутый цикл водооборота 94% (расширение Tazalyq). Открытый портал для жителей Атырау — прозрачность в реальном времени.",
    metrics: [
      { label: "Сенсоры", value: "137" },
      { label: "Водооборот", value: "94%" },
      { label: "Снижение OPEX", value: "$14M/г" },
    ],
    note: "Экономия: ранняя детекция утечек, предиктивное ТО катализаторов, оптимизация сырьевого микса.",
  },
];

export function TechPillars() {
  return (
    <section id="tech" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">03</span>
          <h2 className="display text-5xl md:text-7xl">
            Четыре технологических
            <br />
            модуля
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((p) => (
            <div key={p.n} className="pillar">
              <div className="flex items-start justify-between mb-6">
                <span className="mono text-xs text-[var(--ink-dim)]">
                  МОДУЛЬ · {p.n}
                </span>
                <div className="display text-5xl accent">{p.capex}</div>
              </div>
              <h3 className="display text-3xl mb-3">{p.title}</h3>
              <p className="text-[var(--ink-dim)] leading-relaxed mb-6">
                {p.body}
              </p>
              <div className="grid grid-cols-3 gap-4 mb-6 mono text-sm">
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-[var(--ink-dim)] text-[10px] uppercase tracking-wider">
                      {m.label}
                    </div>
                    <div className="text-xl mt-1">{m.value}</div>
                  </div>
                ))}
              </div>
              <div className="mono text-[11px] text-[var(--ink-dim)] border-t border-[var(--line)] pt-4">
                {p.note}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <LiveHub />
        </div>
      </div>
    </section>
  );
}
