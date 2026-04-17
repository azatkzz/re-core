import {
  Chart,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
  Title,
} from "chart.js";
import { BRAND_COLORS } from "../../data/model";

let registered = false;

export function setupChart() {
  if (registered) return;
  Chart.register(
    ArcElement,
    BarElement,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
    Filler,
    Title
  );
  Chart.defaults.color = BRAND_COLORS.dim;
  Chart.defaults.borderColor = BRAND_COLORS.line;
  Chart.defaults.font.family = "JetBrains Mono, monospace";
  Chart.defaults.font.size = 11;
  registered = true;
}
