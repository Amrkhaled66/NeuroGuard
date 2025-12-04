import { Header } from "@/components/dashboard/Header";
import { AlertRuleBuilder } from "@/components/dashboard/AlertRuleBuilder";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, AlertTriangle, Info } from "lucide-react";

// todo: remove mock functionality
const mockRules = [
  { id: "1", name: "High Seizure Risk", condition: "prediction > 0.8 for 30s", severity: "critical" as const, channels: ["email", "in-app"] as ("email" | "in-app")[], enabled: true },
  { id: "2", name: "Signal Quality Warning", condition: "signal_quality < 0.6 for 60s", severity: "warning" as const, channels: ["in-app"] as ("email" | "in-app")[], enabled: true },
  { id: "3", name: "High False Alarm Rate", condition: "false_alarm_rate > 0.15 for 300s", severity: "info" as const, channels: ["email"] as ("email" | "in-app")[], enabled: false },
];

const mockAlertLog = [
  { id: "1", rule: "High Seizure Risk", patient: "CHB-MIT-01", timestamp: "14:32:15", severity: "critical" },
  { id: "2", rule: "Signal Quality Warning", patient: "CHB-MIT-03", timestamp: "14:15:42", severity: "warning" },
  { id: "3", rule: "High Seizure Risk", patient: "CHB-MIT-01", timestamp: "12:45:33", severity: "critical" },
  { id: "4", rule: "High False Alarm Rate", patient: "CHB-MIT-05", timestamp: "11:20:18", severity: "info" },
  { id: "5", rule: "Signal Quality Warning", patient: "CHB-MIT-02", timestamp: "10:55:02", severity: "warning" },
];

export default function AlertsRulesPage() {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="Alerts & Rules" />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <AlertRuleBuilder
          rules={mockRules}
          onSave={(rule) => console.log("Saving rule:", rule)}
          onDelete={(id) => console.log("Deleting rule:", id)}
          onToggle={(id, enabled) => console.log("Toggling rule:", id, enabled)}
        />
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Alert Log</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[200px]">
              <div className="space-y-0">
                {mockAlertLog.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center gap-4 px-4 py-3 border-b last:border-b-0"
                    data-testid={`alert-log-${alert.id}`}
                  >
                    {getSeverityIcon(alert.severity)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{alert.rule}</span>
                        <Badge variant="outline" className="text-xs">
                          {alert.patient}
                        </Badge>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">
                      {alert.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
