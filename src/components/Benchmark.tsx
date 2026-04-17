type Row = {
  name: string;
  capacity: string;
  capex: string;
  start: string;
  match: string;
  matchClass?: string;
  highlight?: boolean;
};

const rows: Row[] = [
  {
    name: "Santos Moomba (Австралия)",
    capacity: "1.7",
    capex: "$136",
    start: "2024",
    match: "Высокая",
    matchClass: "accent",
  },
  {
    name: "Entropy Glacier (Канада)",
    capacity: "0.32",
    capex: "$162",
    start: "2022",
    match: "Высокая",
    matchClass: "accent",
  },
  {
    name: "Aramco Jubail Hub (КСА)",
    capacity: "9.0",
    capex: "$167",
    start: "2027",
    match: "Средняя",
  },
  {
    name: "Petronas Kasawari (Малайзия)",
    capacity: "3.3",
    capex: "$342",
    start: "2025",
    match: "Средняя",
  },
  {
    name: "RE-CORE 2036 (АНПЗ)",
    capacity: "0.80",
    capex: "$175",
    start: "2029",
    match: "План",
    highlight: true,
  },
  {
    name: "Chevron Gorgon (Австралия)",
    capacity: "4.0",
    capex: "$643",
    start: "2019",
    match: "Низкая (outlier)",
  },
];

export function Benchmark() {
  return (
    <section className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">09</span>
          <h2 className="display text-5xl md:text-7xl">
            Бенчмарк —<br />
            почему наш план реалистичен
          </h2>
        </div>

        <div className="card p-8 overflow-x-auto">
          <table className="fin">
            <thead>
              <tr>
                <th>Проект</th>
                <th>Мощность, Mt</th>
                <th>CAPEX / т CO₂</th>
                <th>Начало</th>
                <th>Сопоставимость</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const hl = r.highlight
                  ? {
                      background: "rgba(212,255,58,0.05)",
                      borderTop: "2px solid var(--accent)",
                      borderBottom: "2px solid var(--accent)",
                    }
                  : undefined;
                const cls = r.highlight ? "accent" : "";
                const strong = (s: string) =>
                  r.highlight ? <strong>{s}</strong> : s;
                return (
                  <tr key={r.name} style={hl}>
                    <td className={cls}>{strong(r.name)}</td>
                    <td className={cls}>{strong(r.capacity)}</td>
                    <td className={cls}>{strong(r.capex)}</td>
                    <td className={cls}>{strong(r.start)}</td>
                    <td className={cls || r.matchClass || ""}>
                      {strong(r.match)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="mono text-[11px] text-[var(--ink-dim)] mt-4">
            Наш CAPEX/т на CCS на уровне медианы мировых проектов после 2020.
            Для SAF co-processing используем действующие установки — это
            половина стоимости greenfield завода ($1.8B на 250 kт/г по данным
            EASA).
          </div>
        </div>
      </div>
    </section>
  );
}
