import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { AlertsList } from "@/components/dashboard/AlertsList";
import { SeizurePredictionChart } from "@/components/charts/SeizurePredictionChart";
import { ConfusionMatrix } from "@/components/charts/ConfusionMatrix";
import { PatientHeatmap } from "@/components/charts/PatientHeatmap";

// todo: remove mock functionality
const mockKPIs = [
  { title: "Accuracy", value: "94.2%", trend: { value: 2.1, direction: "up" as const } },
  { title: "Precision", value: "91.8%", trend: { value: 1.3, direction: "up" as const } },
  { title: "Recall", value: "89.5%", trend: { value: 0.5, direction: "down" as const } },
  { title: "F1 Score", value: "90.6%", trend: { value: 0.8, direction: "up" as const } },
];

const mockAlerts = [
  { id: "1", message: "High seizure probability detected - immediate review recommended", severity: "critical" as const, timestamp: "2 min ago", patient: "CHB-MIT-01" },
  { id: "2", message: "EEG signal quality degraded on channels F3, F4", severity: "warning" as const, timestamp: "15 min ago", patient: "CHB-MIT-03" },
  { id: "3", message: "Model training completed successfully - v2.4.1", severity: "success" as const, timestamp: "1 hour ago" },
  { id: "4", message: "New dataset uploaded: Session 2024-12-04", severity: "info" as const, timestamp: "2 hours ago" },
];

const mockChartData = [
  { time: "00:00", probability: 0.12 },
  { time: "02:00", probability: 0.18 },
  { time: "04:00", probability: 0.32 },
  { time: "06:00", probability: 0.68 },
  { time: "08:00", probability: 0.85, actual: true },
  { time: "10:00", probability: 0.45 },
  { time: "12:00", probability: 0.22 },
  { time: "14:00", probability: 0.35 },
  { time: "16:00", probability: 0.52 },
  { time: "18:00", probability: 0.92, actual: true },
  { time: "20:00", probability: 0.38 },
  { time: "22:00", probability: 0.15 },
];

const generateRandomData = () =>
  Array.from({ length: 24 }, () => Math.random() * 0.6 + Math.random() * 0.2);

const mockHeatmapData = [
  { patient: "CHB-MIT-01", hours: generateRandomData() },
  { patient: "CHB-MIT-02", hours: generateRandomData() },
  { patient: "CHB-MIT-03", hours: generateRandomData() },
  { patient: "CHB-MIT-04", hours: generateRandomData() },
  { patient: "CHB-MIT-05", hours: generateRandomData() },
];

export default function OverviewPage() {
  return (
    <div className="flex flex-col h-full">
      <Header title="Overview Dashboard" showExport onExport={() => console.log("Exporting report...")} />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          {mockKPIs.map((kpi) => (
            <KPICard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              trend={kpi.trend}
              subtitle="vs last week"
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <SeizurePredictionChart data={mockChartData} threshold={0.8} />
          </div>
          <div>
            <ConfusionMatrix
              truePositive={142}
              falsePositive={18}
              trueNegative={1245}
              falseNegative={15}
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <PatientHeatmap data={mockHeatmapData} />
          </div>
          <div>
            <AlertsList alerts={mockAlerts} maxHeight="280px" />
          </div>
        </div>
      </main>
    </div>
  );
}
