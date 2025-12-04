import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2, Bell, Mail, AlertCircle } from "lucide-react";
import { useState } from "react";

interface AlertRule {
  id: string;
  name: string;
  condition: string;
  severity: "critical" | "warning" | "info";
  channels: ("email" | "in-app")[];
  enabled: boolean;
}

interface AlertRuleBuilderProps {
  rules: AlertRule[];
  onSave?: (rule: AlertRule) => void;
  onDelete?: (id: string) => void;
  onToggle?: (id: string, enabled: boolean) => void;
}

export function AlertRuleBuilder({
  rules,
  onSave,
  onDelete,
  onToggle,
}: AlertRuleBuilderProps) {
  const [selectedRule, setSelectedRule] = useState<AlertRule | null>(null);
  const [ruleName, setRuleName] = useState("");
  const [metric, setMetric] = useState("prediction");
  const [operator, setOperator] = useState(">");
  const [threshold, setThreshold] = useState("0.8");
  const [duration, setDuration] = useState("30");
  const [severity, setSeverity] = useState<"critical" | "warning" | "info">("warning");
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [inAppEnabled, setInAppEnabled] = useState(true);

  const handleSave = () => {
    const channels: ("email" | "in-app")[] = [];
    if (emailEnabled) channels.push("email");
    if (inAppEnabled) channels.push("in-app");

    const newRule: AlertRule = {
      id: selectedRule?.id || Date.now().toString(),
      name: ruleName,
      condition: `${metric} ${operator} ${threshold} for ${duration}s`,
      severity,
      channels,
      enabled: true,
    };
    onSave?.(newRule);
    console.log("Saving rule:", newRule);
  };

  const getSeverityColor = (sev: AlertRule["severity"]) => {
    switch (sev) {
      case "critical":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
      case "warning":
        return "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300";
      case "info":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
    }
  };

  return (
    <div className="grid grid-cols-[300px_1fr] gap-6" data-testid="alert-rule-builder">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-base font-medium">Rules</CardTitle>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => {
                setSelectedRule(null);
                setRuleName("");
              }}
              data-testid="button-add-rule"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[400px]">
            <div className="space-y-1 p-2">
              {rules.map((rule) => (
                <div
                  key={rule.id}
                  className={`p-3 rounded-md cursor-pointer hover-elevate ${
                    selectedRule?.id === rule.id ? "bg-muted" : ""
                  }`}
                  onClick={() => {
                    setSelectedRule(rule);
                    setRuleName(rule.name);
                  }}
                  data-testid={`rule-item-${rule.id}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm truncate">{rule.name}</span>
                    <Switch
                      checked={rule.enabled}
                      onCheckedChange={(checked) => onToggle?.(rule.id, checked)}
                      onClick={(e) => e.stopPropagation()}
                      data-testid={`switch-rule-${rule.id}`}
                    />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={`text-xs ${getSeverityColor(rule.severity)}`}>
                      {rule.severity}
                    </Badge>
                    {rule.channels.includes("email") && (
                      <Mail className="w-3 h-3 text-muted-foreground" />
                    )}
                    {rule.channels.includes("in-app") && (
                      <Bell className="w-3 h-3 text-muted-foreground" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">
            {selectedRule ? "Edit Rule" : "New Rule"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Rule Name</Label>
            <Input
              value={ruleName}
              onChange={(e) => setRuleName(e.target.value)}
              placeholder="e.g., High Risk Alert"
              data-testid="input-rule-name"
            />
          </div>
          <div className="space-y-2">
            <Label>Condition</Label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">If</span>
              <Select value={metric} onValueChange={setMetric}>
                <SelectTrigger className="w-[140px]" data-testid="select-metric">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="prediction">Prediction</SelectItem>
                  <SelectItem value="signal_quality">Signal Quality</SelectItem>
                  <SelectItem value="false_alarm_rate">False Alarm Rate</SelectItem>
                </SelectContent>
              </Select>
              <Select value={operator} onValueChange={setOperator}>
                <SelectTrigger className="w-[80px]" data-testid="select-operator">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=">">{">"}</SelectItem>
                  <SelectItem value="<">{"<"}</SelectItem>
                  <SelectItem value=">=">{"≥"}</SelectItem>
                  <SelectItem value="<=">{"≤"}</SelectItem>
                </SelectContent>
              </Select>
              <Input
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className="w-[80px]"
                data-testid="input-threshold"
              />
              <span className="text-sm text-muted-foreground">for</span>
              <Input
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-[80px]"
                data-testid="input-duration"
              />
              <span className="text-sm text-muted-foreground">seconds</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Severity Level</Label>
            <Select value={severity} onValueChange={(v) => setSeverity(v as typeof severity)}>
              <SelectTrigger data-testid="select-severity">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="critical">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    Critical
                  </div>
                </SelectItem>
                <SelectItem value="warning">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    Warning
                  </div>
                </SelectItem>
                <SelectItem value="info">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    Info
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <Label>Notification Channels</Label>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={inAppEnabled}
                  onCheckedChange={setInAppEnabled}
                  data-testid="switch-in-app"
                />
                <Label className="font-normal flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  In-App
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={emailEnabled}
                  onCheckedChange={setEmailEnabled}
                  data-testid="switch-email"
                />
                <Label className="font-normal flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-4">
            <Button onClick={handleSave} data-testid="button-save-rule">
              {selectedRule ? "Update Rule" : "Create Rule"}
            </Button>
            {selectedRule && (
              <Button
                variant="outline"
                onClick={() => onDelete?.(selectedRule.id)}
                data-testid="button-delete-rule"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
