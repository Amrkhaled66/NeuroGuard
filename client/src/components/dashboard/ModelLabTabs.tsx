import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Play, CheckCircle } from "lucide-react";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "recharts";

interface ModelVersion {
  id: string;
  version: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  date: string;
  isActive: boolean;
}

interface ModelLabTabsProps {
  models: ModelVersion[];
  onTrain?: (config: object) => void;
  onSetActive?: (id: string) => void;
}

export function ModelLabTabs({ models, onTrain, onSetActive }: ModelLabTabsProps) {
  const [dataset, setDataset] = useState("");
  const [windowSize, setWindowSize] = useState([30]);
  const [epochs, setEpochs] = useState("100");
  const [learningRate, setLearningRate] = useState("0.001");
  const [trainingLogs, setTrainingLogs] = useState<string[]>([]);
  const [isTraining, setIsTraining] = useState(false);

  const handleStartTraining = () => {
    setIsTraining(true);
    const logs = [
      "[INFO] Loading dataset...",
      "[INFO] Dataset loaded: 2.4GB, 23 subjects",
      "[INFO] Preprocessing data...",
      "[INFO] Applying bandpass filter (0.5-50 Hz)",
      "[INFO] Normalizing signals...",
      "[INFO] Creating training/validation split (80/20)",
      "[INFO] Starting training...",
      "[EPOCH 1/100] Loss: 0.6532, Val Loss: 0.6128",
      "[EPOCH 10/100] Loss: 0.3421, Val Loss: 0.3856",
      "[EPOCH 50/100] Loss: 0.1234, Val Loss: 0.1567",
      "[EPOCH 100/100] Loss: 0.0823, Val Loss: 0.0945",
      "[INFO] Training complete!",
      "[INFO] Model saved as v2.5.0",
    ];
    
    logs.forEach((log, i) => {
      setTimeout(() => {
        setTrainingLogs((prev) => [...prev, log]);
        if (i === logs.length - 1) setIsTraining(false);
      }, i * 300);
    });

    onTrain?.({ dataset, windowSize: windowSize[0], epochs, learningRate });
  };

  const rocData = [
    { fpr: 0, tpr: 0 },
    { fpr: 0.02, tpr: 0.65 },
    { fpr: 0.05, tpr: 0.82 },
    { fpr: 0.1, tpr: 0.91 },
    { fpr: 0.2, tpr: 0.95 },
    { fpr: 0.4, tpr: 0.98 },
    { fpr: 0.6, tpr: 0.99 },
    { fpr: 0.8, tpr: 0.995 },
    { fpr: 1, tpr: 1 },
  ];

  const prData = [
    { recall: 0, precision: 1 },
    { recall: 0.2, precision: 0.98 },
    { recall: 0.4, precision: 0.95 },
    { recall: 0.6, precision: 0.92 },
    { recall: 0.8, precision: 0.88 },
    { recall: 0.9, precision: 0.82 },
    { recall: 0.95, precision: 0.75 },
    { recall: 1, precision: 0.65 },
  ];

  const radarData = models.slice(0, 3).map((m) => ({
    model: m.version,
    accuracy: m.accuracy * 100,
    precision: m.precision * 100,
    recall: m.recall * 100,
    f1: m.f1 * 100,
  }));

  return (
    <Card data-testid="model-lab">
      <CardContent className="p-0">
        <Tabs defaultValue="train" className="w-full">
          <div className="border-b px-4">
            <TabsList className="h-12 bg-transparent p-0 gap-4">
              <TabsTrigger
                value="train"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 pb-3"
                data-testid="tab-train"
              >
                Train Model
              </TabsTrigger>
              <TabsTrigger
                value="evaluate"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 pb-3"
                data-testid="tab-evaluate"
              >
                Evaluate Model
              </TabsTrigger>
              <TabsTrigger
                value="compare"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-1 pb-3"
                data-testid="tab-compare"
              >
                Compare Models
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="train" className="p-4 mt-0">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Dataset</Label>
                  <Select value={dataset} onValueChange={setDataset}>
                    <SelectTrigger data-testid="select-dataset">
                      <SelectValue placeholder="Select dataset" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chb-mit-full">CHB-MIT Full Dataset</SelectItem>
                      <SelectItem value="session-2024">Session 2024-11-15</SelectItem>
                      <SelectItem value="custom">Custom Dataset</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Window Size (seconds): {windowSize[0]}</Label>
                  <Slider
                    value={windowSize}
                    onValueChange={setWindowSize}
                    min={5}
                    max={120}
                    step={5}
                    data-testid="slider-window-size"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Epochs</Label>
                    <Input
                      type="number"
                      value={epochs}
                      onChange={(e) => setEpochs(e.target.value)}
                      data-testid="input-epochs"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Learning Rate</Label>
                    <Input
                      type="text"
                      value={learningRate}
                      onChange={(e) => setLearningRate(e.target.value)}
                      data-testid="input-learning-rate"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleStartTraining}
                  disabled={isTraining || !dataset}
                  className="w-full"
                  data-testid="button-start-training"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {isTraining ? "Training..." : "Start Training"}
                </Button>
              </div>
              <div className="space-y-2">
                <Label>Training Logs</Label>
                <ScrollArea className="h-[280px] rounded-md border bg-muted/30 p-3">
                  <div className="space-y-1 font-mono text-xs">
                    {trainingLogs.map((log, i) => (
                      <div
                        key={i}
                        className={
                          log.includes("ERROR")
                            ? "text-red-500"
                            : log.includes("complete")
                            ? "text-green-500"
                            : "text-muted-foreground"
                        }
                      >
                        {log}
                      </div>
                    ))}
                    {trainingLogs.length === 0 && (
                      <div className="text-muted-foreground">
                        Training logs will appear here...
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="evaluate" className="p-4 mt-0">
            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: "Accuracy", value: "94.2%" },
                { label: "Precision", value: "91.8%" },
                { label: "Recall", value: "89.5%" },
                { label: "F1 Score", value: "90.6%" },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="bg-muted/50 rounded-lg p-4 text-center"
                >
                  <div className="text-xs text-muted-foreground uppercase">
                    {metric.label}
                  </div>
                  <div className="text-2xl font-semibold font-mono mt-1">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium mb-3">ROC Curve</h4>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={rocData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="fpr" tick={{ fontSize: 10 }} label={{ value: "FPR", position: "bottom", fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} label={{ value: "TPR", angle: -90, position: "left", fontSize: 10 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="tpr" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-3">Precision-Recall Curve</h4>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={prData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="recall" tick={{ fontSize: 10 }} label={{ value: "Recall", position: "bottom", fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} label={{ value: "Precision", angle: -90, position: "left", fontSize: 10 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="precision" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="compare" className="p-4 mt-0">
            <div className="grid grid-cols-2 gap-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 font-medium">Version</th>
                      <th className="text-center py-2 font-medium">Accuracy</th>
                      <th className="text-center py-2 font-medium">Precision</th>
                      <th className="text-center py-2 font-medium">Recall</th>
                      <th className="text-center py-2 font-medium">F1</th>
                      <th className="text-right py-2 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {models.map((model) => (
                      <tr key={model.id} className="border-b">
                        <td className="py-2 flex items-center gap-2">
                          {model.version}
                          {model.isActive && (
                            <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-xs">
                              Active
                            </Badge>
                          )}
                        </td>
                        <td className="text-center font-mono">{(model.accuracy * 100).toFixed(1)}%</td>
                        <td className="text-center font-mono">{(model.precision * 100).toFixed(1)}%</td>
                        <td className="text-center font-mono">{(model.recall * 100).toFixed(1)}%</td>
                        <td className="text-center font-mono">{(model.f1 * 100).toFixed(1)}%</td>
                        <td className="text-right">
                          {!model.isActive && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onSetActive?.(model.id)}
                              data-testid={`button-set-active-${model.id}`}
                            >
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Set Active
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-3">Model Comparison</h4>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={[
                      { metric: "Accuracy", v1: 94.2, v2: 92.1, v3: 89.5 },
                      { metric: "Precision", v1: 91.8, v2: 90.5, v3: 88.2 },
                      { metric: "Recall", v1: 89.5, v2: 87.3, v3: 85.1 },
                      { metric: "F1", v1: 90.6, v2: 88.9, v3: 86.6 },
                    ]}>
                      <PolarGrid className="stroke-muted" />
                      <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[80, 100]} tick={{ fontSize: 8 }} />
                      <Radar name="v2.4.1" dataKey="v1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} />
                      <Radar name="v2.3.0" dataKey="v2" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.3} />
                      <Radar name="v2.2.5" dataKey="v3" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.3} />
                      <Legend wrapperStyle={{ fontSize: 10 }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
