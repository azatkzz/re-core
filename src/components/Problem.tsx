const pressures = [
  {
    code: "P-01",
    kind: "Регуляторное",
    title: "CBAM + ETS закрывают европейский экспорт",
    body: "С 2026 года ЕС взимает углеродный сбор на импорт топлива. Цена углерода в Казахстане вырастет с $1 до $50/т к 2030. Для АНПЗ с выбросами 1.4 Mt CO₂/год — это до $70M/год штрафов к 2030.",
    source: "Источник: OECD ECR 2025, Astana Times 08.2025",
  },
  {
    code: "P-02",
    kind: "Рыночное",
    title: "Пик спроса на бензин пройден",
    body: "Электрификация транспорта снижает спрос на автомобильный бензин на 25–30% к 2035. При этом авиатопливо и нефтехимия растут. АНПЗ производит 35 видов продукции — нужна перестройка микса, а не закрытие.",
    source: "Источник: IEA Oil 2024, ANPZ product mix",
  },
  {
    code: "P-03",
    kind: "Экологическое",
    title: "Износ + близость к Каспию",
    body: "Завод 1945 года постройки. Северный Каспий — чувствительная экосистема. Проект Tazalyq частично решает стоки, но атмосферные выбросы SO₂, VOC, NOx и проблема испарительных полей требуют системного подхода.",
    source: "Источник: ANPZ Tazalyq project, Bostanbekov 2016",
  },
];

export function Problem() {
  return (
    <section id="problem" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">01</span>
          <h2 className="display text-5xl md:text-7xl">
            Проблема —<br />
            три давления на АНПЗ
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {pressures.map((p) => (
            <div key={p.code} className="card p-8 reveal">
              <div className="flex items-center gap-3 mb-4">
                <span className="mono text-xs text-[var(--accent-2)]">
                  {p.code}
                </span>
                <span
                  className="tag"
                  style={{
                    borderColor: "var(--accent-2)",
                    color: "var(--accent-2)",
                  }}
                >
                  {p.kind}
                </span>
              </div>
              <h3 className="text-2xl mb-4">{p.title}</h3>
              <p className="text-[var(--ink-dim)] leading-relaxed mb-4">
                {p.body}
              </p>
              <div className="mono text-xs text-[var(--ink-dim)]">
                {p.source}
              </div>
            </div>
          ))}
        </div>

        <div className="card p-10 reveal">
          <div className="flex items-baseline justify-between mb-8 flex-wrap gap-4">
            <h3 className="display text-3xl">
              Исходные параметры Атырауского НПЗ
            </h3>
            <span className="mono text-xs text-[var(--ink-dim)]">
              Baseline, 2025
            </span>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Stat
              label="Мощность"
              value="5.5"
              unit="Mt/год"
              note="глубина переработки 88.8%"
            />
            <Stat
              label="Выбросы CO₂"
              value="1.40"
              unit="Mt/год"
              note="0.28 тCO₂ на тонну сырья"
              color="var(--accent-2)"
            />
            <Stat
              label="Собственник"
              value="99%"
              unit="КМГ"
              note="гос. актив, доступ к DBK"
            />
            <Stat
              label="Штрафы при 0 изменений"
              value="~$70M"
              unit="/год"
              note="к 2030 ETS+CBAM экспозиция"
              color="var(--accent-2)"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  note,
  color,
}: {
  label: string;
  value: string;
  unit: string;
  note: string;
  color?: string;
}) {
  return (
    <div>
      <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-2">
        {label}
      </div>
      <div className="display text-4xl" style={color ? { color } : undefined}>
        {value}{" "}
        <span className="text-lg text-[var(--ink-dim)]">{unit}</span>
      </div>
      <div className="mono text-xs text-[var(--ink-dim)] mt-1">{note}</div>
    </div>
  );
}
