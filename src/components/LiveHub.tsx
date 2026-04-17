import { useEffect, useState } from "react";

type SensorState = {
  co2: number;
  so2: number;
  h2o: number;
  saf: number;
  co2bars: number[];
  so2bars: number[];
  h2obars: number[];
  safbars: number[];
};

function randomBars(n: number, min: number, max: number) {
  return Array.from({ length: n }, () => min + Math.random() * (max - min));
}

function initialSensors(): SensorState {
  return {
    co2: 142.3,
    so2: 0.018,
    h2o: 94.1,
    saf: 612,
    co2bars: randomBars(20, 120, 160),
    so2bars: randomBars(20, 0.01, 0.025),
    h2obars: randomBars(20, 93, 96),
    safbars: randomBars(20, 500, 700),
  };
}

export function LiveHub() {
  const [s, setS] = useState<SensorState>(initialSensors);

  useEffect(() => {
    const tick = () => {
      setS({
        co2: 142 + (Math.random() - 0.5) * 8,
        so2: 0.018 + (Math.random() - 0.5) * 0.006,
        h2o: 94.1 + (Math.random() - 0.5) * 0.3,
        saf: 612 + Math.floor((Math.random() - 0.5) * 20),
        co2bars: randomBars(20, 120, 160),
        so2bars: randomBars(20, 0.01, 0.025),
        h2obars: randomBars(20, 93, 96),
        safbars: randomBars(20, 500, 700),
      });
    };
    const id = window.setInterval(tick, 2000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h3 className="display text-2xl">Re-Core Hub · центр управления</h3>
          <div className="mono text-xs text-[var(--ink-dim)] mt-1">
            Живой прототип — данные обновляются каждую секунду
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="pulse-dot" />
          <span className="mono text-xs">Все системы в норме</span>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-3 mb-4">
        <SensorCell
          label="CO₂ выбросы сейчас"
          value={s.co2.toFixed(1)}
          note="т/час · ↓ 68% vs 2025"
          bars={s.co2bars}
          max={200}
        />
        <SensorCell
          label="SO₂ в воздухе"
          value={s.so2.toFixed(3)}
          note="мг/м³ · норма <0.05"
          bars={s.so2bars}
          max={0.05}
        />
        <SensorCell
          label="Водооборот"
          value={`${s.h2o.toFixed(1)}%`}
          note="замкнутый цикл"
          bars={s.h2obars}
          max={100}
        />
        <SensorCell
          label="SAF произведено"
          value={String(s.saf)}
          note="т сегодня"
          bars={s.safbars}
          max={800}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="sensor-cell">
          <div className="mono text-[10px] text-[var(--ink-dim)] uppercase mb-3">
            Последние инциденты · 24ч
          </div>
          <div className="space-y-2 mono text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--ink-dim)]">
                14:23 Сенсор B-12 · VOC
              </span>
              <span
                className="badge"
                style={{
                  background: "rgba(58,212,198,0.1)",
                  color: "var(--teal)",
                }}
              >
                MINOR
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--ink-dim)]">
                09:51 Клапан K-3 · предиктив.
              </span>
              <span
                className="badge"
                style={{
                  background: "rgba(212,255,58,0.1)",
                  color: "var(--accent)",
                }}
              >
                FIXED
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--ink-dim)]">
                04:12 Вчера · калибровка
              </span>
              <span
                className="badge"
                style={{
                  background: "rgba(212,255,58,0.1)",
                  color: "var(--accent)",
                }}
              >
                OK
              </span>
            </div>
          </div>
        </div>
        <div className="sensor-cell">
          <div className="mono text-[10px] text-[var(--ink-dim)] uppercase mb-3">
            Публичный портал · прозрачность
          </div>
          <div className="space-y-2 mono text-xs">
            <Row label="Посещения сегодня" value="1,247" />
            <Row label="Запросы данных" value="89" />
            <Row label="Доверие (NPS)" value={<span className="accent">+47</span>} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex justify-between">
      <span className="text-[var(--ink-dim)]">{label}</span>
      <span>{value}</span>
    </div>
  );
}

function SensorCell({
  label,
  value,
  note,
  bars,
  max,
}: {
  label: string;
  value: string;
  note: string;
  bars: number[];
  max: number;
}) {
  return (
    <div className="sensor-cell">
      <div className="mono text-[10px] text-[var(--ink-dim)] uppercase">
        {label}
      </div>
      <div className="display text-2xl mt-2 accent">{value}</div>
      <div className="mono text-[10px] text-[var(--ink-dim)]">{note}</div>
      <div className="bar-mini mt-2">
        {bars.map((v, i) => (
          <span key={i} style={{ height: `${(v / max) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}
