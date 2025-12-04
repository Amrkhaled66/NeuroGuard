import { Header } from "@/components/dashboard/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EEGWaveform } from "@/components/charts/EEGWaveform";
import { RiskGauge } from "@/components/charts/RiskGauge";
import { useState } from "react";
import { Activity, Zap, Clock } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

// todo: remove mock functionality
const generateChannelData = (length: number) =>
  Array.from({ length }, () => (Math.random() - 0.5) * 2);

const mockChannels = [
  { name: "FP1-F7", data: generateChannelData(256) },
  { name: "F7-T7", data: generateChannelData(256) },
  { name: "T7-P7", data: generateChannelData(256) },
  { name: "P7-O1", data: generateChannelData(256) },
  { name: "FP1-F3", data: generateChannelData(256) },
  { name: "F3-C3", data: generateChannelData(256) },
  { name: "C3-P3", data: generateChannelData(256) },
  { name: "P3-O1", data: generateChannelData(256) },
  { name: "FP2-F4", data: generateChannelData(256) },
  { name: "F4-C4", data: generateChannelData(256) },
];

const mockPredictionTimeline = Array.from({ length: 60 }, (_, i) => ({
  time: i,
  probability: Math.random() * 0.4 + (i > 30 && i < 45 ? 0.4 : 0),
}));

export default function LiveMonitoringPage() {
  const [patient, setPatient] = useState("chb-mit-01");
  const [timeWindow, setTimeWindow] = useState("10");
  const [currentRisk] = useState(0.72);

  return (
    <div className="flex flex-col h-full">
      <Header title="Live Monitoring" />
      <main className="flex-1 overflow-auto p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Patient:</span>
            <Select value={patient} onValueChange={setPatient}>
              <SelectTrigger className="w-[180px]" data-testid="select-patient">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="chb-mit-01">CHB-MIT-01</SelectItem>
                <SelectItem value="chb-mit-02">CHB-MIT-02</SelectItem>
                <SelectItem value="chb-mit-03">CHB-MIT-03</SelectItem>
                <SelectItem value="chb-mit-04">CHB-MIT-04</SelectItem>
                <SelectItem value="chb-mit-05">CHB-MIT-05</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Channels:</span>
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px]" data-testid="select-channels">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Channels</SelectItem>
                <SelectItem value="frontal">Frontal</SelectItem>
                <SelectItem value="temporal">Temporal</SelectItem>
                <SelectItem value="parietal">Parietal</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Time Window:</span>
            <Select value={timeWindow} onValueChange={setTimeWindow}>
              <SelectTrigger className="w-[120px]" data-testid="select-time-window">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 seconds</SelectItem>
                <SelectItem value="10">10 seconds</SelectItem>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
              <Activity className="w-3 h-3 mr-1" />
              Live
            </Badge>
            <Badge variant="outline" className="font-mono">
              <Clock className="w-3 h-3 mr-1" />
              14:32:45
            </Badge>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-6 h-[calc(100%-80px)]">
          <div className="col-span-3 flex flex-col gap-6">
            <div className="flex-1">
              <EEGWaveform channels={mockChannels} sampleRate={256} duration={parseInt(timeWindow)} />
            </div>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">Prediction Probability Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[100px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockPredictionTimeline}>
                      <XAxis dataKey="time" tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}s`} />
                      <YAxis domain={[0, 1]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                      <ReferenceLine y={0.8} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
                      <Line
                        type="monotone"
                        dataKey="probability"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <RiskGauge value={currentRisk} predictedWindow="14:45 - 15:00" />
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Session Duration</span>
                  <span className="font-mono text-sm">02:32:45</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Predictions Made</span>
                  <span className="font-mono text-sm">1,847</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">High Risk Events</span>
                  <Badge variant="destructive" className="font-mono">3</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Signal Quality</span>
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                    98.5%
                  </Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <Button className="w-full" variant="destructive" data-testid="button-emergency-alert">
                  <Zap className="w-4 h-4 mr-2" />
                  Trigger Emergency Alert
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
