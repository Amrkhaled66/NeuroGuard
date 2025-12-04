import { DatasetTable } from "../dashboard/DatasetTable";

// todo: remove mock functionality
const mockDatasets = [
  {
    id: "1",
    name: "CHB-MIT Full Dataset",
    size: "2.4 GB",
    subjects: 23,
    uploadDate: "2024-12-01",
    owner: "Dr. Smith",
    status: "ready" as const,
  },
  {
    id: "2",
    name: "Session 2024-11-15",
    size: "450 MB",
    subjects: 5,
    uploadDate: "2024-11-15",
    owner: "Dr. Johnson",
    status: "ready" as const,
  },
  {
    id: "3",
    name: "New Patient Recordings",
    size: "890 MB",
    subjects: 8,
    uploadDate: "2024-12-03",
    owner: "Dr. Williams",
    status: "processing" as const,
  },
  {
    id: "4",
    name: "Test Dataset Alpha",
    size: "125 MB",
    subjects: 2,
    uploadDate: "2024-11-28",
    owner: "Research Team",
    status: "error" as const,
  },
];

export default function DatasetTableExample() {
  return (
    <DatasetTable
      datasets={mockDatasets}
      onView={(id) => console.log("View dataset:", id)}
      onPreprocess={(id) => console.log("Preprocess dataset:", id)}
      onDelete={(id) => console.log("Delete dataset:", id)}
    />
  );
}
