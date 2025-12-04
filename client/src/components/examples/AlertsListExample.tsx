import { AlertsList } from "../dashboard/AlertsList";

// todo: remove mock functionality
const mockAlerts = [
  {
    id: "1",
    message: "High seizure probability detected - immediate review recommended",
    severity: "critical" as const,
    timestamp: "2 min ago",
    patient: "CHB-MIT-01",
  },
  {
    id: "2",
    message: "EEG signal quality degraded on channels F3, F4",
    severity: "warning" as const,
    timestamp: "15 min ago",
    patient: "CHB-MIT-03",
  },
  {
    id: "3",
    message: "Model training completed successfully - v2.4.1",
    severity: "success" as const,
    timestamp: "1 hour ago",
  },
  {
    id: "4",
    message: "New dataset uploaded: Session 2024-12-04",
    severity: "info" as const,
    timestamp: "2 hours ago",
  },
  {
    id: "5",
    message: "False positive rate exceeds threshold for Patient CHB-MIT-05",
    severity: "warning" as const,
    timestamp: "3 hours ago",
    patient: "CHB-MIT-05",
  },
];

export default function AlertsListExample() {
  return <AlertsList alerts={mockAlerts} maxHeight="280px" />;
}
