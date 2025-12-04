import { PatientHeatmap } from "../charts/PatientHeatmap";

// todo: remove mock functionality
const generateRandomData = () =>
  Array.from({ length: 24 }, () => Math.random() * 0.6 + Math.random() * 0.2);

const mockData = [
  { patient: "CHB-MIT-01", hours: generateRandomData() },
  { patient: "CHB-MIT-02", hours: generateRandomData() },
  { patient: "CHB-MIT-03", hours: generateRandomData() },
  { patient: "CHB-MIT-04", hours: generateRandomData() },
  { patient: "CHB-MIT-05", hours: generateRandomData() },
  { patient: "CHB-MIT-06", hours: generateRandomData() },
];

export default function PatientHeatmapExample() {
  return <PatientHeatmap data={mockData} />;
}
