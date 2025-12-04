import { SessionTable } from "../dashboard/SessionTable";

// todo: remove mock functionality
const mockSessions = [
  {
    id: "1",
    subject: "CHB-MIT-01",
    sessionCount: 42,
    seizures: 7,
    missed: 1,
    falseAlarms: 3,
    accuracy: 0.943,
    recall: 0.857,
  },
  {
    id: "2",
    subject: "CHB-MIT-02",
    sessionCount: 35,
    seizures: 3,
    missed: 0,
    falseAlarms: 2,
    accuracy: 0.971,
    recall: 1.0,
  },
  {
    id: "3",
    subject: "CHB-MIT-03",
    sessionCount: 38,
    seizures: 5,
    missed: 1,
    falseAlarms: 4,
    accuracy: 0.921,
    recall: 0.8,
  },
  {
    id: "4",
    subject: "CHB-MIT-04",
    sessionCount: 41,
    seizures: 4,
    missed: 0,
    falseAlarms: 1,
    accuracy: 0.985,
    recall: 1.0,
  },
  {
    id: "5",
    subject: "CHB-MIT-05",
    sessionCount: 39,
    seizures: 6,
    missed: 2,
    falseAlarms: 5,
    accuracy: 0.892,
    recall: 0.667,
  },
];

export default function SessionTableExample() {
  return (
    <SessionTable
      sessions={mockSessions}
      onView={(id) => console.log("View session:", id)}
      onDownload={(id) => console.log("Download session:", id)}
    />
  );
}
