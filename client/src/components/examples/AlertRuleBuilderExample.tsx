import { AlertRuleBuilder } from "../dashboard/AlertRuleBuilder";

// todo: remove mock functionality
const mockRules = [
  {
    id: "1",
    name: "High Seizure Risk",
    condition: "prediction > 0.8 for 30s",
    severity: "critical" as const,
    channels: ["email", "in-app"] as ("email" | "in-app")[],
    enabled: true,
  },
  {
    id: "2",
    name: "Signal Quality Warning",
    condition: "signal_quality < 0.6 for 60s",
    severity: "warning" as const,
    channels: ["in-app"] as ("email" | "in-app")[],
    enabled: true,
  },
  {
    id: "3",
    name: "High False Alarm Rate",
    condition: "false_alarm_rate > 0.15 for 300s",
    severity: "info" as const,
    channels: ["email"] as ("email" | "in-app")[],
    enabled: false,
  },
];

export default function AlertRuleBuilderExample() {
  return (
    <AlertRuleBuilder
      rules={mockRules}
      onSave={(rule) => console.log("Saving rule:", rule)}
      onDelete={(id) => console.log("Deleting rule:", id)}
      onToggle={(id, enabled) => console.log("Toggling rule:", id, enabled)}
    />
  );
}
