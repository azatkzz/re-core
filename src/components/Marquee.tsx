const items = [
  "АНПЗ · 5.5 Mt/год · 1945 — сегодня",
  "CBAM старт 2026 · удар по экспорту",
  "КАЗ ETS цена $1→$50/т к 2030",
  "SAF — рынок растёт 60% г/г",
  "AIFC сертифицированные зелёные облигации",
  "ЕБРР + АБР + DBK готовы финансировать",
];

export function Marquee() {
  const flattened = items.flatMap((text, i) => [
    <span key={`t-${i}`}>{text}</span>,
    <span key={`d-${i}`}>●</span>,
  ]);
  const loop = [...flattened, ...flattened.map((n, i) => (
    <span key={`dup-${i}`}>{n.props.children}</span>
  ))];
  return (
    <div className="marquee">
      <div className="marquee-track mono text-sm text-[var(--ink-dim)]">
        {loop}
      </div>
    </div>
  );
}
