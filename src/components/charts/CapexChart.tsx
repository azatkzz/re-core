import { Doughnut } from "react-chartjs-2";
import { BRAND_COLORS } from "../../data/model";
import { setupChart } from "./chartDefaults";

setupChart();

export function CapexChart() {
  return (
    <Doughnut
      data={{
        labels: [
          "CCS $140M",
          "SAF Co-process $130M",
          "Зелёный H₂ $120M",
          "Цифровой Хаб $60M",
          "Резерв $50M",
        ],
        datasets: [
          {
            data: [140, 130, 120, 60, 50],
            backgroundColor: [
              BRAND_COLORS.accent,
              BRAND_COLORS.teal,
              BRAND_COLORS.sand,
              "#9ba197",
              "#3a3f3c",
            ],
            borderColor: BRAND_COLORS.bg,
            borderWidth: 3,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "right",
            labels: {
              usePointStyle: true,
              pointStyle: "rect",
              padding: 12,
              font: { size: 11 },
            },
          },
          tooltip: {
            backgroundColor: BRAND_COLORS.bgSoft,
            titleColor: BRAND_COLORS.ink,
            bodyColor: BRAND_COLORS.ink,
            borderColor: BRAND_COLORS.accent,
            borderWidth: 1,
          },
        },
        cutout: "62%",
      }}
    />
  );
}
