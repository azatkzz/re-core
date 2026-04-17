import { Chart } from "react-chartjs-2";
import { BRAND_COLORS, MODEL } from "../../data/model";
import { setupChart } from "./chartDefaults";

setupChart();

export function CashflowChart() {
  const years = MODEL.annual.map((a) => a.year);
  let cum = 0;
  const cumFcf = MODEL.annual.map((a) => {
    cum += a.fcf;
    return cum;
  });

  return (
    <Chart
      type="bar"
      data={{
        labels: years,
        datasets: [
          {
            type: "bar" as const,
            label: "FCF",
            data: MODEL.annual.map((a) => a.fcf),
            backgroundColor: MODEL.annual.map((a) =>
              a.fcf < 0 ? "rgba(255,107,53,0.6)" : "rgba(212,255,58,0.7)"
            ),
            borderRadius: 2,
            order: 2,
          },
          {
            type: "line" as const,
            label: "Куммулятивно",
            data: cumFcf,
            borderColor: BRAND_COLORS.accent,
            backgroundColor: "transparent",
            borderWidth: 2,
            pointBackgroundColor: BRAND_COLORS.accent,
            pointRadius: 3,
            tension: 0.3,
            order: 1,
            yAxisID: "y1",
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            grid: { color: BRAND_COLORS.line },
            title: {
              display: true,
              text: "FCF, $M",
              color: BRAND_COLORS.dim,
            },
          },
          y1: {
            position: "right",
            grid: { display: false },
            title: {
              display: true,
              text: "Куммул. $M",
              color: BRAND_COLORS.accent,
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
