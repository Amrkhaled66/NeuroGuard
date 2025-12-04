import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Link, useParams } from "wouter";
import {
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Activity,
  Waves,
  Brain,
} from "lucide-react";
import { PredictionResultsPanel } from "@/components/patients/PredictionResultsPanel";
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
  { name: "FP1-F7", data: generateChannelData(512), color: "hsl(var(--chart-1))" },
  { name: "F7-T7", data: generateChannelData(512), color: "hsl(var(--chart-2))" },
  { name: "T7-P7", data: generateChannelData(512), color: "hsl(var(--chart-3))" },
  { name: "P7-O1", data: generateChannelData(512), color: "hsl(var(--chart-4))" },
  { name: "FP1-F3", data: generateChannelData(512), color: "hsl(var(--chart-5))" },
  { name: "F3-C3", data: generateChannelData(512), color: "hsl(var(--chart-1))" },
  { name: "C3-P3", data: generateChannelData(512), color: "hsl(var(--chart-2))" },
  { name: "P3-O1", data: generateChannelData(512), color: "hsl(var(--chart-3))" },
  { name: "FP2-F4", data: generateChannelData(512), color: "hsl(var(--chart-4))" },
  { name: "F4-C4", data: generateChannelData(512), color: "hsl(var(--chart-5))" },
  { name: "C4-P4", data: generateChannelData(512), color: "hsl(var(--chart-1))" },
  { name: "P4-O2", data: generateChannelData(512), color: "hsl(var(--chart-2))" },
];

const mockPredictionData = Array.from({ length: 60 }, (_, i) => ({
  time: `${Math.floor(i / 6)}:${((i % 6) * 10).toString().padStart(2, "0")}`,
  probability: Math.random() * 0.4 + (i > 25 && i < 35 ? 0.5 : 0),
}));

const mockSeizureWindows = [
  { id: "w1", startTime: "4:10", endTime: "5:30", probability: 0.92, severity: "high" as const },
  { id: "w2", startTime: "7:20", endTime: "7:50", probability: 0.68, severity: "moderate" as const },
];

const mockHeatmapData = Array.from({ length: 12 }, (_, channelIdx) =>
  Array.from({ length: 60 }, (_, timeIdx) => ({
    channel: mockChannels[channelIdx]?.name || `CH${channelIdx}`,
    time: timeIdx,
    value: Math.random() * 0.6 + (timeIdx > 25 && timeIdx < 35 && channelIdx < 6 ? 0.3 : 0),
  }))
).flat();

export default function EEGVisualizationPage() {
  const { id, sessionId } = useParams();
  const [activeView, setActiveView] = useState("raw");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [zoomLevel, setZoomLevel] = useState([100]);
  const [timelinePosition, setTimelinePosition] = useState([0]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const generateWaveformPath = (data: number[], width: number, height: number, offset: number): string => {
    const points = data.map((value, i) => {
      const x = (i / data.length) * width;
      const y = height / 2 + (value * height) / 3 * Math.sin(offset + i * 0.05);
      return `${x},${y}`;
    });
    return `M ${points.join(" L ")}`;
  };

  const getHeatColor = (value: number) => {
    if (value >= 0.8) return "bg-red-500";
    if (value >= 0.6) return "bg-orange-500";
    if (value >= 0.4) return "bg-yellow-500";
    if (value >= 0.2) return "bg-green-400";
    return "bg-green-200 dark:bg-green-900";
  };

  return (
    <div className="flex flex-col h-full">
      <Header title="EEG Visualization" />
      <main className="flex-1 overflow-auto p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <Link href={`/patients/${id}`}>
            <Button variant="ghost" size="sm" data-testid="button-back-to-patient">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Patient
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono">
              Session: {sessionId}
            </Badge>
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
              <Activity className="w-3 h-3 mr-1" />
              Processed
            </Badge>
          </div>
        </div>

        {/* View Toggle Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant={activeView === "raw" ? "default" : "outline"}
            onClick={() => setActiveView("raw")}
            data-testid="button-raw-eeg"
          >
            <Waves className="w-4 h-4 mr-2" />
            Raw EEG
          </Button>
          <Button
            variant={activeView === "processed" ? "default" : "outline"}
            onClick={() => setActiveView("processed")}
            data-testid="button-processed-eeg"
          >
            <Activity className="w-4 h-4 mr-2" />
            Processed EEG
          </Button>
          <Button
            variant={activeView === "predictions" ? "default" : "outline"}
            onClick={() => setActiveView("predictions")}
            data-testid="button-prediction-results"
          >
            <Brain className="w-4 h-4 mr-2" />
            Prediction Results
          </Button>
        </div>

        {activeView !== "predictions" ? (
          <>
            {/* EEG Waveform Viewer */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base font-medium">
                    Multi-Channel EEG {activeView === "processed" ? "(Filtered)" : "(Raw)"}
                  </CardTitle>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <ZoomOut className="w-4 h-4 text-muted-foreground" />
                      <Slider
                        value={zoomLevel}
                        onValueChange={setZoomLevel}
                        min={50}
                        max={200}
                        step={10}
                        className="w-24"
                        data-testid="slider-zoom"
                      />
                      <ZoomIn className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground font-mono w-12">
                        {zoomLevel}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0 overflow-hidden max-h-[400px] overflow-y-auto">
                  {mockChannels.map((channel, idx) => (
                    <div
                      key={channel.name}
                      className="flex items-center border-b border-border last:border-b-0"
                      data-testid={`channel-${channel.name}`}
                    >
                      <div className="w-20 px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/50 shrink-0">
                        {channel.name}
                      </div>
                      <div className="flex-1 h-10 relative overflow-hidden">
                        <svg
                          width="100%"
                          height="100%"
                          viewBox="0 0 1000 40"
                          preserveAspectRatio="none"
                          className="text-foreground"
                        >
                          <path
                            d={generateWaveformPath(channel.data, 1000, 40, currentTime + idx)}
                            fill="none"
                            stroke={channel.color}
                            strokeWidth="1.5"
                          />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Timeline Controls */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setTimelinePosition([Math.max(0, timelinePosition[0] - 10)])}
                      data-testid="button-skip-back"
                    >
                      <SkipBack className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsPlaying(!isPlaying)}
                      data-testid="button-play-pause"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setTimelinePosition([Math.min(100, timelinePosition[0] + 10)])}
                      data-testid="button-skip-forward"
                    >
                      <SkipForward className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex-1">
                    <Slider
                      value={timelinePosition}
                      onValueChange={setTimelinePosition}
                      min={0}
                      max={100}
                      step={1}
                      className="w-full"
                      data-testid="slider-timeline"
                    />
                  </div>
                  <span className="text-sm font-mono text-muted-foreground w-24 text-right">
                    {formatTime(timelinePosition[0] * 6)} / 10:00
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Prediction Chart and Heatmap */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">Prediction Probability</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockPredictionData}>
                        <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                        <YAxis
                          domain={[0, 1]}
                          tick={{ fontSize: 10 }}
                          tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                        />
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

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-medium">Seizure Activity Heatmap</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {mockChannels.slice(0, 8).map((channel, channelIdx) => (
                      <div key={channel.name} className="flex items-center gap-1">
                        <div className="w-14 text-xs text-muted-foreground truncate">
                          {channel.name}
                        </div>
                        <div className="flex-1 flex gap-0.5">
                          {Array.from({ length: 30 }, (_, timeIdx) => {
                            const value = mockHeatmapData.find(
                              (d) => d.channel === channel.name && d.time === timeIdx * 2
                            )?.value || 0;
                            return (
                              <div
                                key={timeIdx}
                                className={`flex-1 h-4 rounded-sm ${getHeatColor(value)}`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-end gap-3 mt-3">
                    <span className="text-xs text-muted-foreground">Risk:</span>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-green-200 dark:bg-green-900 rounded-sm" />
                      <span className="text-xs text-muted-foreground">Low</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-yellow-500 rounded-sm" />
                      <span className="text-xs text-muted-foreground">Med</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-red-500 rounded-sm" />
                      <span className="text-xs text-muted-foreground">High</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        ) : (
          <PredictionResultsPanel
            riskScore={0.72}
            timelineData={mockPredictionData}
            seizureWindows={mockSeizureWindows}
            sessionId={sessionId || "unknown"}
            onExportPDF={() => console.log("Exporting PDF...")}
            onSaveSession={() => console.log("Saving session...")}
          />
        )}
      </main>
    </div>
  );
}
