import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, AlertCircle, Info, CheckCircle } from "lucide-react";

interface Alert {
  id: string;
  message: string;
  severity: "critical" | "warning" | "info" | "success";
  timestamp: string;
  patient?: string;
}

interface AlertsListProps {
  alerts: Alert[];
  maxHeight?: string;
}

export function AlertsList({ alerts, maxHeight = "300px" }: AlertsListProps) {
  const getSeverityConfig = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return {
          icon: AlertCircle,
          color: "bg-red-500",
          badge: "destructive" as const,
          borderColor: "border-l-red-500",
        };
      case "warning":
        return {
          icon: AlertTriangle,
          color: "bg-orange-500",
          badge: "secondary" as const,
          borderColor: "border-l-orange-500",
        };
      case "info":
        return {
          icon: Info,
          color: "bg-blue-500",
          badge: "secondary" as const,
          borderColor: "border-l-blue-500",
        };
      case "success":
        return {
          icon: CheckCircle,
          color: "bg-green-500",
          badge: "secondary" as const,
          borderColor: "border-l-green-500",
        };
    }
  };

  return (
    <Card data-testid="alerts-list">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium flex items-center gap-2">
          Recent Alerts
          <Badge variant="secondary" className="text-xs">
            {alerts.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea style={{ height: maxHeight }}>
          <div className="space-y-0">
            {alerts.map((alert) => {
              const config = getSeverityConfig(alert.severity);
              const Icon = config.icon;
              return (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 px-4 py-3 border-l-4 ${config.borderColor} hover-elevate`}
                  data-testid={`alert-item-${alert.id}`}
                >
                  <Icon className={`w-4 h-4 mt-0.5 ${
                    alert.severity === "critical" ? "text-red-500" :
                    alert.severity === "warning" ? "text-orange-500" :
                    alert.severity === "info" ? "text-blue-500" :
                    "text-green-500"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{alert.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground font-mono">
                        {alert.timestamp}
                      </span>
                      {alert.patient && (
                        <Badge variant="outline" className="text-xs">
                          {alert.patient}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
