import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileDown, Save, AlertCircle, CheckCircle, Clock } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  ReferenceArea,
} from "recharts";

interface SeizureWindow {
  id: string;
  startTime: string;
  endTime: string;
  probability: number;
  severity: "high" | "moderate" | "low";
}

interface PredictionResultsPanelProps {
  riskScore: number;
  timelineData: { time: string; probability: number }[];
  seizureWindows: SeizureWindow[];
  sessionId: string;
  onExportPDF?: () => void;
  onSaveSession?: () => void;
}

export function PredictionResultsPanel({
  riskScore,
  timelineData,
  seizureWindows,
  sessionId,
  onExportPDF,
  onSaveSession,
}: PredictionResultsPanelProps) {
  const getRiskLevel = (score: number) => {
    if (score >= 0.8) return { label: "Critical", color: "bg-red-500", textColor: "text-red-500" };
    if (score >= 0.6) return { label: "High", color: "bg-orange-500", textColor: "text-orange-500" };
    if (score >= 0.4) return { label: "Moderate", color: "bg-yellow-500", textColor: "text-yellow-500" };
    return { label: "Low", color: "bg-green-500", textColor: "text-green-500" };
  };

  const risk = getRiskLevel(riskScore);

  const getSeverityBadge = (severity: SeizureWindow["severity"]) => {
    switch (severity) {
      case "high":
        return <Badge variant="destructive">High Risk</Badge>;
      case "moderate":
        return <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">Moderate</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">Low</Badge>;
    }
  };

  return (
    <div className="space-y-6" data-testid="prediction-results-panel">
      {/* Risk Score Card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Overall Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="hsl(var(--muted))"
                  strokeWidth="10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={riskScore >= 0.8 ? "#ef4444" : riskScore >= 0.6 ? "#f97316" : riskScore >= 0.4 ? "#eab308" : "#22c55e"}
                  strokeWidth="10"
                  strokeDasharray={`${riskScore * 251.2} 251.2`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-3xl font-bold font-mono ${risk.textColor}`}>
                  {(riskScore * 100).toFixed(0)}%
                </span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge className={`${risk.color} text-white`}>{risk.label} Risk</Badge>
                <span className="text-sm text-muted-foreground">Session: {sessionId}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {riskScore >= 0.6
                  ? "Elevated seizure probability detected. Recommend close monitoring and clinical review."
                  : "Seizure probability within normal range. Continue standard monitoring protocol."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Seizure Probability Timeline */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Seizure Probability Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                <YAxis
                  domain={[0, 1]}
                  tick={{ fontSize: 10 }}
                  tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                />
                <Tooltip
                  formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, "Probability"]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <ReferenceLine y={0.8} stroke="hsl(var(--destructive))" strokeDasharray="5 5" />
                {seizureWindows
                  .filter((w) => w.severity === "high")
                  .map((window, i) => (
                    <ReferenceArea
                      key={i}
                      x1={window.startTime}
                      x2={window.endTime}
                      fill="hsl(var(--destructive))"
                      fillOpacity={0.1}
                    />
                  ))}
                <Line
                  type="monotone"
                  dataKey="probability"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Highlighted Seizure Windows */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Detected Seizure Windows</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[200px]">
            <div className="space-y-0">
              {seizureWindows.length === 0 ? (
                <div className="p-6 text-center text-muted-foreground">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p>No significant seizure windows detected</p>
                </div>
              ) : (
                seizureWindows.map((window) => (
                  <div
                    key={window.id}
                    className="flex items-center gap-4 px-4 py-3 border-b last:border-b-0"
                    data-testid={`seizure-window-${window.id}`}
                  >
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm">
                          {window.startTime} - {window.endTime}
                        </span>
                        {getSeverityBadge(window.severity)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Peak probability: {(window.probability * 100).toFixed(1)}%
                      </p>
                    </div>
                    <Button variant="outline" size="sm" data-testid={`button-review-${window.id}`}>
                      Review
                    </Button>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <Button onClick={onExportPDF} data-testid="button-export-pdf">
          <FileDown className="w-4 h-4 mr-2" />
          Export as PDF
        </Button>
        <Button variant="outline" onClick={onSaveSession} data-testid="button-save-session">
          <Save className="w-4 h-4 mr-2" />
          Save Session
        </Button>
      </div>
    </div>
  );
}
