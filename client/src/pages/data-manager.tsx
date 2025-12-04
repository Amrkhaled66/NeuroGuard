import { Header } from "@/components/dashboard/Header";
import { DatasetTable } from "@/components/dashboard/DatasetTable";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

// todo: remove mock functionality
const mockDatasets = [
  { id: "1", name: "CHB-MIT Full Dataset", size: "2.4 GB", subjects: 23, uploadDate: "2024-12-01", owner: "Dr. Smith", status: "ready" as const },
  { id: "2", name: "Session 2024-11-15", size: "450 MB", subjects: 5, uploadDate: "2024-11-15", owner: "Dr. Johnson", status: "ready" as const },
  { id: "3", name: "New Patient Recordings", size: "890 MB", subjects: 8, uploadDate: "2024-12-03", owner: "Dr. Williams", status: "processing" as const },
  { id: "4", name: "Test Dataset Alpha", size: "125 MB", subjects: 2, uploadDate: "2024-11-28", owner: "Research Team", status: "error" as const },
  { id: "5", name: "Validation Set 2024", size: "320 MB", subjects: 4, uploadDate: "2024-11-20", owner: "Dr. Smith", status: "ready" as const },
];

export default function DataManagerPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDatasets = mockDatasets.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.owner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <Header title="Data Manager" />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search datasets..."
            className="pl-9"
            data-testid="input-search-datasets"
          />
        </div>
        <DatasetTable
          datasets={filteredDatasets}
          onView={(id) => console.log("Viewing dataset:", id)}
          onPreprocess={(id) => console.log("Preprocessing dataset:", id)}
          onDelete={(id) => console.log("Deleting dataset:", id)}
          onUpload={(file, metadata) => console.log("Uploading:", file, metadata)}
        />
      </main>
    </div>
  );
}
