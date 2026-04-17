import React from "react";

type Risk = {
  level: "ВЫСОКИЙ" | "СРЕДНИЙ" | "НИЗКИЙ";
  title: string;
  body: string;
};

const risks: Risk[] = [
  {
    level: "ВЫСОКИЙ",
    title: "Задержка спроса на SAF",
    body: "Мандаты ЕС/Великобритании могут ослабнуть. Митигация: long-term offtake с Turkish Airlines/Air Astana до старта СAPEX.",
  },
  {
    level: "ВЫСОКИЙ",
    title: "Перерасход CAPEX на CCS",
    body: "Большие CCS проекты часто дороже плана. Митигация: EPC контракт с lump-sum турнки (Sinopec уже строил на АНПЗ).",
  },
  {
    level: "СРЕДНИЙ",
    title: "Сырьевая база SAF",
    body: "UCO в Казахстане ограничен. Митигация: импорт рапсового масла из Узбекистана, выращивание рыжика в Костанайской области.",
  },
  {
    level: "СРЕДНИЙ",
    title: "Тариф на ВИЭ-электроэнергию",
    body: "Цена PPA на ветер может вырасти. Митигация: 15-летний CfD с Samruk-Energy + субсидия через Зелёный фонд.",
  },
  {
    level: "НИЗКИЙ",
    title: "Регуляторная непредсказуемость",
    body: "ETS Казахстана еще формируется. Митигация: проект соответствует стратегии углеродной нейтральности РК до 2060 — гос. поддержка гарантирована.",
  },
];

const badgeStyle: Record<Risk["level"], React.CSSProperties> = {
  ВЫСОКИЙ: { background: "rgba(255,107,53,0.15)", color: "var(--accent-2)" },
  СРЕДНИЙ: { background: "rgba(212,255,58,0.15)", color: "var(--accent)" },
  НИЗКИЙ: { background: "rgba(58,212,198,0.15)", color: "var(--teal)" },
};

export function Risks() {
  return (
    <section className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">08</span>
          <h2 className="display text-5xl md:text-7xl">Риски и митигация</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <h3 className="display text-xl mb-6">Топ-5 рисков</h3>
            <div className="space-y-5">
              {risks.map((r) => (
                <div key={r.title}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="badge" style={badgeStyle[r.level]}>
                      {r.level}
                    </span>
                    <span>{r.title}</span>
                  </div>
                  <p className="text-sm text-[var(--ink-dim)] pl-2 border-l border-[var(--line-strong)] ml-2">
                    {r.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-8">
            <h3 className="display text-xl mb-6">
              Матрица вероятность × эффект
            </h3>
            <RiskMatrix />
            <div className="mono text-[11px] text-[var(--ink-dim)] mt-6 leading-relaxed">
              R-1: задержка спроса SAF · R-2: перерасход CAPEX CCS · R-3: сырьё
              SAF · R-4: тариф ВИЭ · R-5: регуляторика
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RiskMatrix() {
  const cells: { label: string; bg: string }[][] = [
    [
      { label: "", bg: "rgba(58,212,198,0.08)" },
      { label: "R-3", bg: "rgba(212,255,58,0.12)" },
      { label: "R-1", bg: "rgba(255,107,53,0.18)" },
    ],
    [
      { label: "", bg: "rgba(58,212,198,0.08)" },
      { label: "R-4", bg: "rgba(212,255,58,0.12)" },
      { label: "R-2", bg: "rgba(255,107,53,0.18)" },
    ],
    [
      { label: "R-5", bg: "rgba(58,212,198,0.08)" },
      { label: "", bg: "rgba(58,212,198,0.08)" },
      { label: "", bg: "rgba(212,255,58,0.12)" },
    ],
  ];
  const rowLabels = ["Высокая", "Средн.", "Низкая"];
  return (
    <div className="grid grid-cols-4 gap-1" style={{ maxWidth: "100%" }}>
      <div />
      <div className="mono text-[10px] text-center text-[var(--ink-dim)] uppercase">
        Низкий
      </div>
      <div className="mono text-[10px] text-center text-[var(--ink-dim)] uppercase">
        Средн.
      </div>
      <div className="mono text-[10px] text-center text-[var(--ink-dim)] uppercase">
        Высокий
      </div>
      {cells.map((row, i) => (
        <React.Fragment key={`row-${i}`}>
          <div className="mono text-[10px] text-[var(--ink-dim)] uppercase flex items-center">
            {rowLabels[i]}
          </div>
          {row.map((c, j) => (
            <div
              key={`c-${i}-${j}`}
              className="risk-cell"
              style={{ background: c.bg }}
            >
              {c.label}
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}
