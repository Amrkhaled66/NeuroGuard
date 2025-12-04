import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface HeatmapData {
  patient: string;
  hours: number[];
}

interface PatientHeatmapProps {
  data: HeatmapData[];
}

export function PatientHeatmap({ data }: PatientHeatmapProps) {
  const getHeatColor = (value: number) => {
    if (value >= 0.8) return "bg-red-500";
    if (value >= 0.6) return "bg-orange-500";
    if (value >= 0.4) return "bg-yellow-500";
    if (value >= 0.2) return "bg-green-400";
    return "bg-green-200 dark:bg-green-900";
  };

  const hours = Array.from({ length: 24 }, (_, i) => 
    i.toString().padStart(2, "0") + ":00"
  );

  return (
    <Card data-testid="patient-heatmap">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">
          Seizure Activity Heatmap
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="flex gap-1 mb-2">
              <div className="w-24 shrink-0" />
              {hours.filter((_, i) => i % 3 === 0).map((h) => (
                <div
                  key={h}
                  className="flex-1 text-xs text-muted-foreground text-center"
                >
                  {h}
                </div>
              ))}
            </div>
            <div className="space-y-1">
              {data.map((row) => (
                <div key={row.patient} className="flex gap-1 items-center">
                  <div className="w-24 shrink-0 text-xs font-medium truncate">
                    {row.patient}
                  </div>
                  <div className="flex-1 flex gap-0.5">
                    {row.hours.map((value, i) => (
                      <Tooltip key={i}>
                        <TooltipTrigger asChild>
                          <div
                            className={`flex-1 h-5 rounded-sm ${getHeatColor(value)} cursor-pointer transition-opacity hover:opacity-80`}
                            data-testid={`heatmap-cell-${row.patient}-${i}`}
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-xs">
                            {row.patient} - {hours[i]}: {(value * 100).toFixed(0)}% risk
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end gap-3 mt-4">
              <span className="text-xs text-muted-foreground">Risk Level:</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-3 bg-green-200 dark:bg-green-900 rounded-sm" />
                <span className="text-xs text-muted-foreground">Low</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-4 h-3 bg-yellow-500 rounded-sm" />
                <span className="text-xs text-muted-foreground">Medium</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-4 h-3 bg-red-500 rounded-sm" />
                <span className="text-xs text-muted-foreground">High</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
