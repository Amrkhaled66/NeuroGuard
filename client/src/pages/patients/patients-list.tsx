import { Header } from "@/components/dashboard/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "wouter";
import { Search, Plus, Eye, FileText } from "lucide-react";
import { useState } from "react";

// todo: remove mock functionality
const mockPatients = [
  { id: "p1", name: "John Anderson", age: 45, medicalId: "MRN-2024-001", eegFilesCount: 12, lastSession: "2024-12-03", status: "active" },
  { id: "p2", name: "Sarah Mitchell", age: 32, medicalId: "MRN-2024-002", eegFilesCount: 8, lastSession: "2024-12-02", status: "active" },
  { id: "p3", name: "Robert Chen", age: 58, medicalId: "MRN-2024-003", eegFilesCount: 15, lastSession: "2024-12-01", status: "monitoring" },
  { id: "p4", name: "Emily Davis", age: 28, medicalId: "MRN-2024-004", eegFilesCount: 5, lastSession: "2024-11-28", status: "active" },
  { id: "p5", name: "Michael Thompson", age: 67, medicalId: "MRN-2024-005", eegFilesCount: 22, lastSession: "2024-11-25", status: "critical" },
  { id: "p6", name: "Lisa Rodriguez", age: 41, medicalId: "MRN-2024-006", eegFilesCount: 9, lastSession: "2024-11-20", status: "active" },
  { id: "p7", name: "David Kim", age: 53, medicalId: "MRN-2024-007", eegFilesCount: 11, lastSession: "2024-11-18", status: "monitoring" },
];

export default function PatientsListPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPatients = mockPatients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.medicalId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "monitoring":
        return <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">Monitoring</Badge>;
      default:
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Active</Badge>;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="Patients Management" />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patients by name or medical ID..."
              className="pl-9"
              data-testid="input-search-patients"
            />
          </div>
          <Link href="/patients/add">
            <Button data-testid="button-add-patient">
              <Plus className="w-4 h-4 mr-2" />
              Add Patient
            </Button>
          </Link>
        </div>

        <Card data-testid="patients-table">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="text-xs font-semibold uppercase">Patient Name</TableHead>
                  <TableHead className="text-xs font-semibold uppercase text-center">Age</TableHead>
                  <TableHead className="text-xs font-semibold uppercase">Medical ID</TableHead>
                  <TableHead className="text-xs font-semibold uppercase text-center">EEG Files</TableHead>
                  <TableHead className="text-xs font-semibold uppercase text-center">Last Session</TableHead>
                  <TableHead className="text-xs font-semibold uppercase text-center">Status</TableHead>
                  <TableHead className="text-xs font-semibold uppercase text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.map((patient, idx) => (
                  <TableRow
                    key={patient.id}
                    className={idx % 2 === 0 ? "bg-background" : "bg-muted/30"}
                    data-testid={`patient-row-${patient.id}`}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-xs font-medium text-primary">
                            {patient.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <span className="font-medium">{patient.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center font-mono">{patient.age}</TableCell>
                    <TableCell className="font-mono text-sm">{patient.medicalId}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="font-mono">{patient.eegFilesCount}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-sm text-muted-foreground">
                      {patient.lastSession}
                    </TableCell>
                    <TableCell className="text-center">
                      {getStatusBadge(patient.status)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/patients/${patient.id}`}>
                        <Button variant="outline" size="sm" data-testid={`button-view-patient-${patient.id}`}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Profile
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing {filteredPatients.length} of {mockPatients.length} patients</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
