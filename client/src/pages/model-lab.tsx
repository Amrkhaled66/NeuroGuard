import { Header } from "@/components/dashboard/Header";
import { ModelLabTabs } from "@/components/dashboard/ModelLabTabs";

// todo: remove mock functionality
const mockModels = [
  { id: "1", version: "v2.4.1", accuracy: 0.942, precision: 0.918, recall: 0.895, f1: 0.906, date: "2024-12-03", isActive: true },
  { id: "2", version: "v2.3.0", accuracy: 0.921, precision: 0.905, recall: 0.873, f1: 0.889, date: "2024-11-28", isActive: false },
  { id: "3", version: "v2.2.5", accuracy: 0.895, precision: 0.882, recall: 0.851, f1: 0.866, date: "2024-11-15", isActive: false },
  { id: "4", version: "v2.1.0", accuracy: 0.878, precision: 0.865, recall: 0.832, f1: 0.848, date: "2024-10-30", isActive: false },
];

export default function ModelLabPage() {
  return (
    <div className="flex flex-col h-full">
      <Header title="Model Lab" />
      <main className="flex-1 overflow-auto p-6">
        <ModelLabTabs
          models={mockModels}
          onTrain={(config) => console.log("Training with config:", config)}
          onSetActive={(id) => console.log("Setting active model:", id)}
        />
      </main>
    </div>
  );
}
