export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg)]" />

      <svg
        className="absolute top-0 right-0 opacity-30"
        width="600"
        height="600"
        viewBox="0 0 600 600"
      >
        <circle
          cx="300"
          cy="300"
          r="200"
          stroke="var(--accent)"
          strokeWidth="0.5"
          fill="none"
        />
        <circle
          cx="300"
          cy="300"
          r="150"
          stroke="var(--accent)"
          strokeWidth="0.5"
          fill="none"
        />
        <circle
          cx="300"
          cy="300"
          r="100"
          stroke="var(--accent)"
          strokeWidth="0.5"
          fill="none"
        />
        <path className="flow-line" d="M50,300 Q150,200 300,300 T550,300" />
        <path
          className="flow-line"
          d="M50,350 Q200,250 350,350 T550,350"
          style={{ animationDelay: "0.5s" }}
        />
        <path
          className="flow-line"
          d="M50,250 Q250,150 400,250 T550,250"
          style={{ animationDelay: "1s" }}
        />
      </svg>

      <div className="max-w-[1400px] mx-auto px-8 w-full relative z-10">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <div className="flex gap-3 mb-8 flex-wrap">
              <span className="tag tag-accent">● Case 2 · Refinery 2035</span>
              <span className="tag">Атырау, Казахстан</span>
              <span className="tag">2026 — 2036</span>
              <span className="tag">$500M CAPEX</span>
            </div>

            <h1 className="display text-[clamp(48px,9vw,140px)] leading-[0.88] mb-8">
              Нефтепереработка,
              <br />
              которая <span className="accent glow-accent italic">остаётся</span>
              <br />в{" "}
              <span
                style={{
                  textDecoration: "line-through",
                  textDecorationColor: "var(--accent-2)",
                  textDecorationThickness: "6px",
                }}
              >
                умирает
              </span>{" "}
              в 2036
            </h1>

            <p
              className="text-xl md:text-2xl text-[var(--ink-dim)] max-w-2xl leading-relaxed mb-10"
              style={{ fontWeight: 300 }}
            >
              RE-CORE 2036 — план перевода Атырауского НПЗ из устаревшего
              актива в прибыльный хаб низкоуглеродного топлива за десять лет.
              Без остановки производства, без списания капитала.
            </p>

            <div className="flex gap-3 flex-wrap">
              <a href="#problem" className="btn-primary">
                Смотреть план →
              </a>
              <a href="#financial" className="btn-ghost">
                Финансовая модель
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4">
            <HeroKpi
              label="NPV (11 лет + TV)"
              value="$2.04B"
              note="при WACC 6.05%"
            />
            <HeroKpi
              label="Снижение CO₂"
              value="−93%"
              note="к 2033, от базовых 1.40 Mt"
            />
            <HeroKpi
              label="Окупаемость"
              value="7.8 лет"
              note="точка безубыточности — 2033"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)]">
          Прокрутите
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24">
          <path
            d="M8 0 V20 M2 14 L8 22 L14 14"
            stroke="var(--ink-dim)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
}

function HeroKpi({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="card p-6">
      <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-2">
        {label}
      </div>
      <div className="display text-4xl accent">{value}</div>
      <div className="mono text-xs text-[var(--ink-dim)] mt-2">{note}</div>
    </div>
  );
}
