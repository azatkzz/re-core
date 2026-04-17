const beneficiaries = [
  {
    label: "Для владельца (КМГ)",
    body: "Сохранение $3B капитализации актива + вход в рынок SAF с премией 45%.",
  },
  {
    label: "Для Казахстана",
    body: "Первый в Центральной Азии нефтехимический хаб с Net Zero-ready статусом к 2036.",
  },
  {
    label: "Для Атырау",
    body: "320 новых high-tech рабочих мест + возвращение качества воздуха к нормам ВОЗ к 2033.",
  },
];

const criteria = [
  "Снижение CO₂ · 93%",
  "Устойчивые технологии · 4 модуля",
  "OPEX эконом. · $43M/г",
  "IRR · 37.7%",
];

export function Conclusion() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="tag tag-accent mb-6 inline-block">
            ● Заключение
          </span>
          <h2 className="display text-5xl md:text-8xl leading-[0.9]">
            Это не адаптация
            <br />
            <span className="accent italic">это опережение.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {beneficiaries.map((b) => (
            <div key={b.label} className="card p-8 text-center">
              <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-4">
                {b.label}
              </div>
              <p className="text-lg leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="mono text-xs text-[var(--ink-dim)] uppercase tracking-wider mb-4">
            По четырём критериям кейса
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            {criteria.map((c) => (
              <span key={c} className="tag">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
