type Tier = {
  share: string;
  amount: string;
  title: string;
  body: string;
  rate: string;
  term: string;
  barPct: number;
};

const tiers: Tier[] = [
  {
    share: "40%",
    amount: "$200M",
    title: "Зелёные облигации · AIX + CBI certified",
    body: "Размещение через Astana International Exchange, внешний ревью AIFC Green Finance Centre (CBI аккредитация). Целевые инвесторы — ESG-фонды ЕС, суверенные фонды Азии.",
    rate: "6.5%",
    term: "срок 10 лет",
    barPct: 40,
  },
  {
    share: "25%",
    amount: "$125M",
    title: "МФО · ЕБРР + АБР + АБИИ",
    body: "ЕБРР уже финансировал модернизацию АНПЗ (2015). Концессионная ставка + техническое содействие. АБИИ — инфраструктурный фокус, поддерживает CCS в Центральной Азии.",
    rate: "4.5%",
    term: "срок 12 лет",
    barPct: 25,
  },
  {
    share: "15%",
    amount: "$75M",
    title: "Банк развития Казахстана (DBK)",
    body: "Субсидированный кредит + государственная гарантия по линии Минэкологии. Направлен на цифровой хаб и водооборот как приоритет «зелёной» таксономии РК.",
    rate: "5.5%",
    term: "срок 8 лет",
    barPct: 15,
  },
  {
    share: "15%",
    amount: "$75M",
    title: "КазМунайГаз · собственный капитал",
    body: "Реинвестирование операционной прибыли АНПЗ + пополнение от листинга КМГ. Демонстрирует skin in the game для внешних инвесторов.",
    rate: "9.0%",
    term: "бессрочно",
    barPct: 15,
  },
  {
    share: "5%",
    amount: "$25M",
    title: "Авиакомпании · SAF offtake prepayment",
    body: "Эйр Астана, FlyArystan, Turkish Airlines, Lufthansa Group. Долгосрочные контракты поставки 10–15 лет с авансом 5% от стоимости. Снижает рыночный риск.",
    rate: "3.0%",
    term: "10+ лет",
    barPct: 5,
  },
];

export function Financing() {
  return (
    <section className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">06</span>
          <h2 className="display text-5xl md:text-7xl">
            Финансирование —<br />
            пятиуровневый стек
          </h2>
        </div>

        <div className="mb-8">
          <p
            className="text-xl text-[var(--ink-dim)] max-w-3xl leading-relaxed"
            style={{ fontWeight: 300 }}
          >
            WACC <span className="accent">6.05%</span> — ниже рыночного
            благодаря субсидиям купонных ставок AIFC, концессионным тарифам МФО
            и авансам авиакомпаний по SAF offtake.
          </p>
        </div>

        <div className="space-y-3">
          {tiers.map((t, i) => (
            <div key={i} className="card p-6 flex items-center gap-6 flex-wrap">
              <div style={{ width: 80 }}>
                <div className="display text-3xl accent">{t.share}</div>
                <div className="mono text-[10px] text-[var(--ink-dim)]">
                  {t.amount}
                </div>
              </div>
              <div className="flex-1 min-w-[280px]">
                <h4 className="text-lg mb-1">{t.title}</h4>
                <p className="text-sm text-[var(--ink-dim)]">{t.body}</p>
              </div>
              <div className="text-right mono text-sm">
                <div>
                  {t.rate === "9.0%" ? "cost of equity" : t.rate === "3.0%" ? "эффект. ставка" : t.share === "40%" ? "купон" : "ставка"}{" "}
                  <span className="accent">{t.rate}</span>
                </div>
                <div className="text-[10px] text-[var(--ink-dim)]">{t.term}</div>
              </div>
              <div className="w-full bg-[var(--line)] h-1 rounded-full overflow-hidden mt-2">
                <div
                  className="h-full bg-[var(--accent)]"
                  style={{ width: `${t.barPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 card p-8 bg-gradient-to-r from-[var(--bg-soft)] to-transparent">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div>
              <div className="mono text-xs text-[var(--ink-dim)] uppercase tracking-wider mb-2">
                Средневзвешенная стоимость капитала
              </div>
              <div className="display text-5xl">
                <span className="accent">6.05%</span>
              </div>
            </div>
            <div className="max-w-md text-sm text-[var(--ink-dim)] leading-relaxed">
              Для сравнения: типичный WACC нефтяных проектов в регионе 9–11%.
              Наши <span className="accent">6.05%</span> — результат green
              premium и гос. поддержки зелёной таксономии РК.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
