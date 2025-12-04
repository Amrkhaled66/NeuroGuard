import { SeizurePredictionChart } from "../charts/SeizurePredictionChart";

// todo: remove mock functionality
const mockData = [
  { time: "00:00", probability: 0.12 },
  { time: "01:00", probability: 0.15 },
  { time: "02:00", probability: 0.18 },
  { time: "03:00", probability: 0.25 },
  { time: "04:00", probability: 0.32 },
  { time: "05:00", probability: 0.45 },
  { time: "06:00", probability: 0.68 },
  { time: "07:00", probability: 0.85, actual: true },
  { time: "08:00", probability: 0.72 },
  { time: "09:00", probability: 0.45 },
  { time: "10:00", probability: 0.28 },
  { time: "11:00", probability: 0.22 },
  { time: "12:00", probability: 0.18 },
  { time: "13:00", probability: 0.15 },
  { time: "14:00", probability: 0.20 },
  { time: "15:00", probability: 0.35 },
  { time: "16:00", probability: 0.52 },
  { time: "17:00", probability: 0.78 },
  { time: "18:00", probability: 0.92, actual: true },
  { time: "19:00", probability: 0.65 },
  { time: "20:00", probability: 0.38 },
  { time: "21:00", probability: 0.22 },
  { time: "22:00", probability: 0.15 },
  { time: "23:00", probability: 0.12 },
];

export default function SeizurePredictionChartExample() {
  return <SeizurePredictionChart data={mockData} threshold={0.8} />;
}
