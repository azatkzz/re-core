import { EmissionsChart } from "./charts/EmissionsChart";

const social = [
  { label: "Новых рабочих мест (IT, инженеры, химики)", value: "+320" },
  { label: "Переобучение существующего персонала", value: "1,200" },
  { label: "Партнёрства с вузами (Атырауский ун-т, КБТУ)", value: "4" },
  { label: "Отчисления в городской экологический фонд", value: "$2M/г" },
];

const whyWins = [
  "Открытый доступ к данным об экологии в реальном времени. Сенсоры у жителей в приложении.",
  "Rехультивация испарительных полей — территория возвращается городу к 2034.",
  "Снижение риска аварийных выбросов SO₂ — сейчас город в зоне риска по исследованиям Bostanbekov 2016.",
  "Город получает статус «зелёного индустриального кластера» — политический вес в рамках стратегии 2060.",
];

export function Impact() {
  return (
    <section id="impact" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">07</span>
          <h2 className="display text-5xl md:text-7xl">
            Экологический эффект
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Metric
            label="Куммулятивный абатмент 2026—2036"
            value="8.5 Mt"
            note="CO₂-эквивалента — эквивалент годовых выбросов всей Атырауской области"
          />
          <Metric
            label="SO₂ выбросы в воздух"
            value="−78%"
            note="К 2033 — за счёт электрификации печей и замены SMR на электролиз"
          />
          <Metric
            label="Водоотбор из Урала"
            value="−85%"
            note="Замкнутый цикл 94% + очистка по стандарту Tazalyq II"
          />
        </div>

        <div className="card p-8 mb-8">
          <h3 className="display text-2xl mb-6">
            Траектория снижения CO₂ · АНПЗ 2025 — 2036
          </h3>
          <div style={{ height: 360 }}>
            <EmissionsChart />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="card p-8">
            <h3 className="display text-xl mb-6">
              Социальный эффект для Атырау
            </h3>
            <div className="space-y-4">
              {social.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex items-center justify-between ${
                    i < social.length - 1
                      ? "pb-4 border-b border-[var(--line)]"
                      : ""
                  }`}
                >
                  <span>{s.label}</span>
                  <span className="display text-2xl accent">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-8">
            <h3 className="display text-xl mb-6">Почему Атырау выигрывает</h3>
            <div className="space-y-4 text-[var(--ink-dim)]">
              {whyWins.map((w, i) => (
                <div key={i} className="flex gap-4">
                  <span className="accent mono text-sm flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{w}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="card p-8">
      <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-3">
        {label}
      </div>
      <div className="display text-5xl accent mb-2">{value}</div>
      <div className="text-sm text-[var(--ink-dim)]">{note}</div>
    </div>
  );
}
