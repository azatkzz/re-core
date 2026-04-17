import { Bar } from "react-chartjs-2";
import { BRAND_COLORS, MODEL } from "../../data/model";
import { setupChart } from "./chartDefaults";

setupChart();

export function RevenueChart() {
  const years = MODEL.annual.map((a) => a.year);
  return (
    <Bar
      data={{
        labels: years,
        datasets: [
          {
            label: "SAF премия",
            data: MODEL.annual.map((a) => a.saf_revenue),
            backgroundColor: BRAND_COLORS.accent,
            stack: "s",
          },
          {
            label: "ETS избежано",
            data: MODEL.annual.map((a) => a.ets_avoided),
            backgroundColor: BRAND_COLORS.teal,
            stack: "s",
          },
          {
            label: "CBAM избежано",
            data: MODEL.annual.map((a) => a.cbam_avoided),
            backgroundColor: BRAND_COLORS.sand,
            stack: "s",
          },
          {
            label: "OPEX эконом.",
            data: MODEL.annual.map(
              (a) => a.energy_savings + a.digital_savings
            ),
            backgroundColor: "#7a8075",
            stack: "s",
          },
          {
            label: "CO₂ EOR",
            data: MODEL.annual.map((a) => a.co2_eor_revenue),
            backgroundColor: "#4a4f48",
            stack: "s",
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
              text: "$M/год",
              color: BRAND_COLORS.dim,
            },
            stacked: true,
          },
          x: { grid: { color: BRAND_COLORS.line }, stacked: true },
        },
        plugins: {
          legend: {
            labels: {
              usePointStyle: true,
              pointStyle: "rect",
              padding: 8,
              font: { size: 10 },
            },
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
