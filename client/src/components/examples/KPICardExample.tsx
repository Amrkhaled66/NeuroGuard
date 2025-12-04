import { KPICard } from "../dashboard/KPICard";

export default function KPICardExample() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <KPICard
        title="Accuracy"
        value="94.2%"
        trend={{ value: 2.1, direction: "up" }}
        subtitle="vs last week"
      />
      <KPICard
        title="Precision"
        value="91.8%"
        trend={{ value: 1.3, direction: "up" }}
        subtitle="vs last week"
      />
      <KPICard
        title="Recall"
        value="89.5%"
        trend={{ value: 0.5, direction: "down" }}
        subtitle="vs last week"
      />
      <KPICard
        title="F1 Score"
        value="90.6%"
        trend={{ value: 0.8, direction: "up" }}
        subtitle="vs last week"
      />
    </div>
  );
}
