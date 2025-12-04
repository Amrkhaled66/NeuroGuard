import { Header } from "@/components/dashboard/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SessionTable } from "@/components/dashboard/SessionTable";
import { Calendar } from "lucide-react";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from "recharts";

// todo: remove mock functionality
const mockPerformanceData = [
  { date: "Nov 1", accuracy: 0.89, recall: 0.85, precision: 0.87 },
  { date: "Nov 8", accuracy: 0.90, recall: 0.86, precision: 0.88 },
  { date: "Nov 15", accuracy: 0.91, recall: 0.87, precision: 0.89 },
  { date: "Nov 22", accuracy: 0.92, recall: 0.88, precision: 0.90 },
  { date: "Nov 29", accuracy: 0.93, recall: 0.89, precision: 0.91 },
  { date: "Dec 4", accuracy: 0.94, recall: 0.90, precision: 0.92 },
];

const mockSeizureData = [
  { subject: "CHB-01", actual: 7, predicted: 6 },
  { subject: "CHB-02", actual: 3, predicted: 3 },
  { subject: "CHB-03", actual: 5, predicted: 4 },
  { subject: "CHB-04", actual: 4, predicted: 4 },
  { subject: "CHB-05", actual: 6, predicted: 5 },
];

const mockSessions = [
  { id: "1", subject: "CHB-MIT-01", sessionCount: 42, seizures: 7, missed: 1, falseAlarms: 3, accuracy: 0.943, recall: 0.857 },
  { id: "2", subject: "CHB-MIT-02", sessionCount: 35, seizures: 3, missed: 0, falseAlarms: 2, accuracy: 0.971, recall: 1.0 },
  { id: "3", subject: "CHB-MIT-03", sessionCount: 38, seizures: 5, missed: 1, falseAlarms: 4, accuracy: 0.921, recall: 0.8 },
  { id: "4", subject: "CHB-MIT-04", sessionCount: 41, seizures: 4, missed: 0, falseAlarms: 1, accuracy: 0.985, recall: 1.0 },
  { id: "5", subject: "CHB-MIT-05", sessionCount: 39, seizures: 6, missed: 2, falseAlarms: 5, accuracy: 0.892, recall: 0.667 },
];

export default function HistoricalAnalysisPage() {
  const [dateRange, setDateRange] = useState("30d");
  const [modelVersion, setModelVersion] = useState("v2.4.1");

  return (
    <div className="flex flex-col h-full">
      <Header title="Historical Analysis" showExport onExport={() => console.log("Exporting...")} />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[180px]" data-testid="select-date-range">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Model Version:</span>
            <Select value={modelVersion} onValueChange={setModelVersion}>
              <SelectTrigger className="w-[120px]" data-testid="select-model-version">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="v2.4.1">v2.4.1</SelectItem>
                <SelectItem value="v2.3.0">v2.3.0</SelectItem>
                <SelectItem value="v2.2.5">v2.2.5</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" data-testid="button-apply-filters">
            Apply Filters
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Performance Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0.8, 1]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                    <Tooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`]} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="accuracy" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={{ r: 3 }} name="Accuracy" />
                    <Line type="monotone" dataKey="recall" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ r: 3 }} name="Recall" />
                    <Line type="monotone" dataKey="precision" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={{ r: 3 }} name="Precision" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Actual vs Predicted Seizures</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockSeizureData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="actual" fill="hsl(var(--chart-1))" name="Actual" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="predicted" fill="hsl(var(--chart-2))" name="Predicted" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
        <SessionTable
          sessions={mockSessions}
          onView={(id) => console.log("Viewing session:", id)}
          onDownload={(id) => console.log("Downloading session:", id)}
        />
      </main>
    </div>
  );
}
