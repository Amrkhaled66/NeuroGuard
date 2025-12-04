import { Header } from "@/components/dashboard/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { PredictionResultsPanel } from "@/components/patients/PredictionResultsPanel";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const mockTimelineData = Array.from({ length: 60 }, (_, i) => ({
  time: `${Math.floor(i / 6)}:${((i % 6) * 10).toString().padStart(2, "0")}`,
  probability: Math.random() * 0.4 + (i > 25 && i < 35 ? 0.5 : 0) + (i > 45 && i < 52 ? 0.3 : 0),
}));

const mockSeizureWindows = [
  { id: "w1", startTime: "4:10", endTime: "5:30", probability: 0.92, severity: "high" as const },
  { id: "w2", startTime: "7:30", endTime: "8:20", probability: 0.78, severity: "high" as const },
  { id: "w3", startTime: "2:00", endTime: "2:30", probability: 0.55, severity: "moderate" as const },
];

export default function PredictionResultsPage() {
  const { id, sessionId } = useParams();
  const { toast } = useToast();

  const handleExportPDF = () => {
    console.log("Exporting PDF for session:", sessionId);
    toast({
      title: "Exporting PDF",
      description: "Your prediction report is being generated...",
    });
  };

  const handleSaveSession = () => {
    console.log("Saving session:", sessionId);
    toast({
      title: "Session Saved",
      description: "The prediction results have been saved to the patient record.",
    });
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="Prediction Results" />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Link href={`/patients/${id}`}>
            <Button variant="ghost" size="sm" data-testid="button-back-to-patient">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Patient
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono">
              Session: {sessionId}
            </Badge>
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
              Analysis Complete
            </Badge>
          </div>
        </div>

        <PredictionResultsPanel
          riskScore={0.72}
          timelineData={mockTimelineData}
          seizureWindows={mockSeizureWindows}
          sessionId={sessionId || "unknown"}
          onExportPDF={handleExportPDF}
          onSaveSession={handleSaveSession}
        />
      </main>
    </div>
  );
}
