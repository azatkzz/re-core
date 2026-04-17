import { Line } from "react-chartjs-2";
import { BRAND_COLORS, MODEL } from "../../data/model";
import { setupChart } from "./chartDefaults";

setupChart();

export function EmissionsChart() {
  const baselineEmissions = Array(12).fill(1.4);
  const actualEmissions = [
    1.4,
    ...MODEL.annual.map((a) => Math.max(0.1, 1.4 - a.abatement_Mt)),
  ];
  const years = [2025, ...MODEL.annual.map((a) => a.year)];

  return (
    <Line
      data={{
        labels: years,
        datasets: [
          {
            label: "Базовая траектория (без действий)",
            data: baselineEmissions,
            borderColor: BRAND_COLORS.accent2,
            borderDash: [6, 6],
            backgroundColor: "transparent",
            borderWidth: 2,
            pointRadius: 0,
            tension: 0,
          },
          {
            label: "RE-CORE 2036 траектория",
            data: actualEmissions,
            borderColor: BRAND_COLORS.accent,
            backgroundColor: "rgba(212,255,58,0.08)",
            borderWidth: 3,
            pointBackgroundColor: BRAND_COLORS.accent,
            pointRadius: 4,
            tension: 0.35,
            fill: true,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            min: 0,
            max: 1.6,
            grid: { color: BRAND_COLORS.line },
            title: {
              display: true,
              text: "Выбросы CO₂, Mt/год",
              color: BRAND_COLORS.dim,
            },
          },
          x: { grid: { color: BRAND_COLORS.line } },
        },
        plugins: {
          legend: {
            labels: { usePointStyle: true, pointStyle: "rect" },
          },
          tooltip: {
            backgroundColor: BRAND_COLORS.bgSoft,
            borderColor: BRAND_COLORS.accent,
            borderWidth: 1,
          },
        },
      }}
    />
  );
}
