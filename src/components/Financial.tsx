import { useMemo, useState } from "react";
import { MODEL } from "../data/model";
import { CapexChart } from "./charts/CapexChart";
import { CashflowChart } from "./charts/CashflowChart";
import { RevenueChart } from "./charts/RevenueChart";

const WACC = 0.0605;

function formatM(v: number): string {
  const sign = v < 0 ? "-" : "";
  return `${sign}$${Math.abs(Math.round(v)).toLocaleString()}M`;
}

function irr(cfs: number[], guess = 0.1) {
  let r = guess;
  for (let k = 0; k < 200; k++) {
    let fv = 0,
      dv = 0;
    cfs.forEach((cf, i) => {
      fv += cf / Math.pow(1 + r, i);
      dv += (-i * cf) / Math.pow(1 + r, i + 1);
    });
    if (Math.abs(dv) < 1e-9) break;
    const nr = r - fv / dv;
    if (Math.abs(nr - r) < 1e-7) return nr;
    r = nr;
  }
  return r;
}

type Scenario = {
  npv: number;
  irr: number;
  payback: number | null;
  label: string;
  color: string;
};

function computeScenario(
  carbon: number,
  saf: number,
  capexM: number
): Scenario {
  const carbonFactor = carbon / 100;
  const safFactor = saf / 100;
  const capexFactor = capexM / 100;

  const adjFcfs = MODEL.annual.map((a) => {
    const adjCapex = a.capex * capexFactor;
    const adjRev =
      a.saf_revenue * safFactor +
      (a.ets_avoided + a.cbam_avoided) * carbonFactor +
      a.energy_savings +
      a.digital_savings +
      a.co2_eor_revenue;
    const inc_opex = adjRev * 0.18;
    return adjRev - inc_opex - adjCapex;
  });

  const steady = adjFcfs[adjFcfs.length - 1];
  const tv = steady > 0 ? steady / (WACC - 0.02) : 0;
  const extended = [...adjFcfs];
  extended[extended.length - 1] += tv;

  let npv = 0;
  extended.forEach((f, i) => {
    npv += f / Math.pow(1 + WACC, i);
  });

  const irrVal = irr(extended);

  let cum = 0;
  let pb: number | null = null;
  for (let i = 0; i < adjFcfs.length; i++) {
    cum += adjFcfs[i];
    if (cum >= 0 && pb === null) {
      const prev = cum - adjFcfs[i];
      const frac = -prev / adjFcfs[i];
      pb = i + frac;
      break;
    }
  }

  const sev = Math.abs(carbon - 100) + Math.abs(saf - 100) + Math.abs(capexM - 100);
  const direction = carbon + saf - capexM;
  let label = "Базовый";
  let color = "var(--accent)";
  if (sev < 10) {
    label = "Базовый";
    color = "var(--accent)";
  } else if (direction > 120) {
    label = "Оптимистичный";
    color = "var(--teal)";
  } else if (direction < 80) {
    label = "Пессимистичный";
    color = "var(--accent-2)";
  } else {
    label = "Смешанный";
    color = "var(--sand)";
  }

  return { npv, irr: irrVal, payback: pb, label, color };
}

export function Financial() {
  const [carbon, setCarbon] = useState(100);
  const [saf, setSaf] = useState(100);
  const [capex, setCapex] = useState(100);

  const scenario = useMemo(
    () => computeScenario(carbon, saf, capex),
    [carbon, saf, capex]
  );

  const reset = () => {
    setCarbon(100);
    setSaf(100);
    setCapex(100);
  };

  return (
    <section id="financial" className="py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-baseline gap-8 mb-16">
          <span className="mono text-[var(--ink-dim)] text-sm">05</span>
          <h2 className="display text-5xl md:text-7xl">Финансовая модель</h2>
        </div>

        <div className="card p-8 mb-8">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <h3 className="display text-2xl">
                Интерактивная чувствительность
              </h3>
              <div className="mono text-xs text-[var(--ink-dim)] mt-1">
                Двигайте ползунки — NPV и IRR пересчитываются в реальном времени
              </div>
            </div>
            <button
              onClick={reset}
              className="mono text-xs text-[var(--ink-dim)] hover:text-[var(--accent)] transition"
            >
              ↺ Сброс
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <Slider
              label="Цена углерода"
              value={carbon}
              onChange={setCarbon}
              min={50}
              max={150}
              left="слабая"
              center="базовая"
              right="агрессивная"
            />
            <Slider
              label="SAF премия"
              value={saf}
              onChange={setSaf}
              min={60}
              max={140}
              left="−40%"
              center="база"
              right="+40%"
            />
            <Slider
              label="CAPEX перерасход"
              value={capex}
              onChange={setCapex}
              min={85}
              max={130}
              left="−15%"
              center="план"
              right="+30%"
            />
          </div>

          <div className="grid md:grid-cols-4 gap-4 pt-8 border-t border-[var(--line)]">
            <Out label="NPV (с TV)" value={formatM(scenario.npv)} />
            <Out
              label="IRR (с TV)"
              value={`${(scenario.irr * 100).toFixed(1)}%`}
            />
            <Out
              label="Окупаемость"
              value={
                scenario.payback
                  ? `${(scenario.payback + 1).toFixed(1)} лет`
                  : ">11 лет"
              }
            />
            <div>
              <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-2">
                Сценарий
              </div>
              <div
                className="display text-2xl mt-2"
                style={{ color: scenario.color }}
              >
                {scenario.label}
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="card p-8">
            <h3 className="display text-xl mb-6">Распределение $500M CAPEX</h3>
            <div style={{ height: 280 }}>
              <CapexChart />
            </div>
          </div>
          <div className="card p-8">
            <h3 className="display text-xl mb-6">Годовой денежный поток</h3>
            <div style={{ height: 280 }}>
              <CashflowChart />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="card p-8">
            <h3 className="display text-xl mb-6">
              Источники возврата капитала
            </h3>
            <div style={{ height: 300 }}>
              <RevenueChart />
            </div>
            <div className="mono text-[11px] text-[var(--ink-dim)] mt-4">
              SAF премия + ETS/CBAM избежание + OPEX экономия + CO₂ EOR
            </div>
          </div>
          <div className="card p-8">
            <h3 className="display text-xl mb-6">Сценарный анализ</h3>
            <div className="space-y-5">
              <ScenarioCard
                title="Пессимистичный"
                note="carbon −40%, SAF −30%, CAPEX +15%"
                value="$1,197M"
                irr="IRR 27.0%"
              />
              <ScenarioCard
                title="Базовый"
                note="план · КАЗ NDC траектория"
                value="$2,038M"
                irr="IRR 37.7%"
                highlight
              />
              <ScenarioCard
                title="Оптимистичный"
                note="carbon +30%, SAF +20%, CAPEX −5%"
                value="$2,612M"
                irr="IRR 43.4%"
              />
            </div>
          </div>
        </div>

        <div className="card p-8 overflow-x-auto">
          <h3 className="display text-xl mb-6">Годовой P&amp;L (M $USD)</h3>
          <FinTable />
        </div>
      </div>
    </section>
  );
}

function Slider({
  label,
  value,
  onChange,
  min,
  max,
  left,
  center,
  right,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  left: string;
  center: string;
  right: string;
}) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="mono text-[11px] uppercase tracking-wider text-[var(--ink-dim)]">
          {label}
        </span>
        <span className="mono text-sm accent">{value}%</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
      />
      <div className="flex justify-between mt-1 mono text-[10px] text-[var(--ink-dim)]">
        <span>{left}</span>
        <span>{center}</span>
        <span>{right}</span>
      </div>
    </div>
  );
}

function Out({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mono text-[10px] uppercase tracking-wider text-[var(--ink-dim)] mb-2">
        {label}
      </div>
      <div className="display text-4xl accent">{value}</div>
    </div>
  );
}

function ScenarioCard({
  title,
  note,
  value,
  irr,
  highlight,
}: {
  title: string;
  note: string;
  value: string;
  irr: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-lg ${
        highlight ? "border-2" : "border border-[var(--line)]"
      }`}
      style={highlight ? { borderColor: "var(--accent)" } : undefined}
    >
      <div className="flex justify-between items-baseline mb-2">
        <span
          className={`mono text-xs uppercase tracking-wider ${
            highlight ? "accent" : "text-[var(--ink-dim)]"
          }`}
        >
          {title}
        </span>
        <span className="mono text-[10px] text-[var(--ink-dim)]">{note}</span>
      </div>
      <div className="flex justify-between items-baseline">
        <span className={`display text-2xl ${highlight ? "accent" : ""}`}>
          {value}
        </span>
        <span className="mono text-sm accent">{irr}</span>
      </div>
    </div>
  );
}

function FinTable() {
  let cum = 0;
  return (
    <table className="fin">
      <thead>
        <tr>
          <th>Год</th>
          <th>CAPEX</th>
          <th>SAF доход</th>
          <th>ETS/CBAM изб.</th>
          <th>OPEX эконом.</th>
          <th>EBITDA</th>
          <th>FCF</th>
          <th>Куммул.</th>
          <th>CO₂ Mt</th>
        </tr>
      </thead>
      <tbody>
        {MODEL.annual.map((a) => {
          cum += a.fcf;
          const opexSaving = a.energy_savings + a.digital_savings;
          return (
            <tr key={a.year}>
              <td>{a.year}</td>
              <td>{a.capex.toFixed(1)}</td>
              <td>{a.saf_revenue.toFixed(1)}</td>
              <td>{(a.ets_avoided + a.cbam_avoided).toFixed(1)}</td>
              <td>{opexSaving.toFixed(1)}</td>
              <td>{a.ebitda.toFixed(1)}</td>
              <td
                style={{
                  color: a.fcf < 0 ? "var(--accent-2)" : "var(--accent)",
                }}
              >
                {a.fcf.toFixed(1)}
              </td>
              <td
                style={{
                  color: cum < 0 ? "var(--accent-2)" : "var(--accent)",
                }}
              >
                {cum.toFixed(0)}
              </td>
              <td>{a.abatement_Mt.toFixed(2)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
