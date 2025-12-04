import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link, useParams, useLocation } from "wouter";
import {
  ArrowLeft,
  Upload,
  User,
  FileText,
  Brain,
  StickyNote,
  Eye,
  Download,
  Calendar,
  Activity,
} from "lucide-react";
import { EEGUploadModal } from "@/components/patients/EEGUploadModal";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// todo: remove mock functionality
const mockPatient = {
  id: "p1",
  name: "John Anderson",
  age: 45,
  gender: "Male",
  medicalId: "MRN-2024-001",
  status: "active",
  diagnosis: "Focal Epilepsy",
  physician: "Dr. Sarah Smith",
  admissionDate: "2024-01-15",
  notes: "Patient presents with focal seizures originating from the left temporal lobe. History of febrile seizures in childhood. Currently on Levetiracetam 500mg twice daily.",
};

const mockEEGSessions = [
  { id: "s1", date: "2024-12-03", duration: "2h 15m", channels: 21, seizures: 2, status: "analyzed" },
  { id: "s2", date: "2024-12-01", duration: "4h 30m", channels: 21, seizures: 0, status: "analyzed" },
  { id: "s3", date: "2024-11-28", duration: "1h 45m", channels: 21, seizures: 1, status: "analyzed" },
  { id: "s4", date: "2024-11-25", duration: "3h 00m", channels: 21, seizures: 0, status: "analyzed" },
  { id: "s5", date: "2024-11-20", duration: "2h 30m", channels: 21, seizures: 3, status: "analyzed" },
];

const mockSummaryData = [
  { month: "Jul", seizures: 5 },
  { month: "Aug", seizures: 4 },
  { month: "Sep", seizures: 6 },
  { month: "Oct", seizures: 3 },
  { month: "Nov", seizures: 4 },
  { month: "Dec", seizures: 2 },
];

export default function PatientProfilePage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [notes, setNotes] = useState(mockPatient.notes);

  const handleUploadComplete = (sessionId: string) => {
    console.log("Upload complete, navigating to visualization:", sessionId);
    setLocation(`/patients/${id}/eeg/${sessionId}`);
  };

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
      <Header title="Patient Profile" />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/patients">
            <Button variant="ghost" size="sm" data-testid="button-back-to-list">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Patients
            </Button>
          </Link>
          <Button onClick={() => setUploadModalOpen(true)} data-testid="button-upload-eeg">
            <Upload className="w-4 h-4 mr-2" />
            Upload EEG File
          </Button>
        </div>

        {/* Patient Info Card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-semibold text-primary">
                  {mockPatient.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-semibold">{mockPatient.name}</h2>
                  {getStatusBadge(mockPatient.status)}
                  <Badge variant="outline">{mockPatient.diagnosis}</Badge>
                </div>
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Medical ID:</span>
                    <p className="font-mono">{mockPatient.medicalId}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Age / Gender:</span>
                    <p>{mockPatient.age} years / {mockPatient.gender}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Primary Physician:</span>
                    <p>{mockPatient.physician}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Admission Date:</span>
                    <p>{mockPatient.admissionDate}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="profile" className="flex items-center gap-2" data-testid="tab-profile">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="eeg-sessions" className="flex items-center gap-2" data-testid="tab-eeg-sessions">
              <FileText className="w-4 h-4" />
              EEG Sessions
            </TabsTrigger>
            <TabsTrigger value="predictions" className="flex items-center gap-2" data-testid="tab-predictions">
              <Brain className="w-4 h-4" />
              Predictions
            </TabsTrigger>
            <TabsTrigger value="notes" className="flex items-center gap-2" data-testid="tab-notes">
              <StickyNote className="w-4 h-4" />
              Notes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <div className="grid grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">Seizure Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockSummaryData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="seizures"
                          stroke="hsl(var(--chart-1))"
                          strokeWidth={2}
                          dot={{ r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total EEG Sessions</span>
                    <span className="font-mono font-semibold">{mockEEGSessions.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Recording Time</span>
                    <span className="font-mono font-semibold">14h 00m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Detected Seizures</span>
                    <Badge variant="destructive" className="font-mono">6</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Last Session</span>
                    <span className="text-sm">2024-12-03</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">Risk Assessment</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center h-[200px]">
                  <div className="relative w-24 h-24">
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
                        stroke="#f97316"
                        strokeWidth="10"
                        strokeDasharray={`${0.65 * 251.2} 251.2`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold font-mono text-orange-500">65%</span>
                    </div>
                  </div>
                  <Badge className="mt-3 bg-orange-500 text-white">Moderate Risk</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="eeg-sessions" className="mt-6">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="text-xs font-semibold uppercase">Date</TableHead>
                      <TableHead className="text-xs font-semibold uppercase text-center">Duration</TableHead>
                      <TableHead className="text-xs font-semibold uppercase text-center">Channels</TableHead>
                      <TableHead className="text-xs font-semibold uppercase text-center">Seizures</TableHead>
                      <TableHead className="text-xs font-semibold uppercase text-center">Status</TableHead>
                      <TableHead className="text-xs font-semibold uppercase text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockEEGSessions.map((session, idx) => (
                      <TableRow
                        key={session.id}
                        className={idx % 2 === 0 ? "bg-background" : "bg-muted/30"}
                        data-testid={`session-row-${session.id}`}
                      >
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            {session.date}
                          </div>
                        </TableCell>
                        <TableCell className="text-center font-mono">{session.duration}</TableCell>
                        <TableCell className="text-center font-mono">{session.channels}</TableCell>
                        <TableCell className="text-center">
                          <Badge variant={session.seizures > 0 ? "destructive" : "secondary"}>
                            {session.seizures}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                            Analyzed
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Link href={`/patients/${id}/eeg/${session.id}`}>
                              <Button variant="ghost" size="icon" data-testid={`button-view-session-${session.id}`}>
                                <Eye className="w-4 h-4" />
                              </Button>
                            </Link>
                            <Button variant="ghost" size="icon" data-testid={`button-download-session-${session.id}`}>
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Prediction History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  View prediction results from analyzed EEG sessions.
                </p>
                <div className="space-y-3">
                  {mockEEGSessions.filter(s => s.seizures > 0).map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg border"
                    >
                      <div>
                        <div className="font-medium">Session: {session.date}</div>
                        <div className="text-sm text-muted-foreground">
                          {session.seizures} seizure(s) detected
                        </div>
                      </div>
                      <Link href={`/patients/${id}/eeg/${session.id}/results`}>
                        <Button variant="outline" size="sm">
                          View Results
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notes" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-medium">Clinical Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[200px]"
                  placeholder="Enter clinical notes..."
                  data-testid="textarea-clinical-notes"
                />
                <Button data-testid="button-save-notes">Save Notes</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <EEGUploadModal
          open={uploadModalOpen}
          onOpenChange={setUploadModalOpen}
          patientId={id || ""}
          patientName={mockPatient.name}
          onUploadComplete={handleUploadComplete}
        />
      </main>
    </div>
  );
}
