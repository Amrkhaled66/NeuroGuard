import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ConfusionMatrixProps {
  truePositive: number;
  falsePositive: number;
  trueNegative: number;
  falseNegative: number;
}

export function ConfusionMatrix({
  truePositive,
  falsePositive,
  trueNegative,
  falseNegative,
}: ConfusionMatrixProps) {
  const total = truePositive + falsePositive + trueNegative + falseNegative;
  
  const getIntensity = (value: number) => {
    const percent = value / total;
    if (percent > 0.4) return "bg-primary/30";
    if (percent > 0.2) return "bg-primary/20";
    return "bg-primary/10";
  };

  return (
    <Card data-testid="confusion-matrix">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Confusion Matrix</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="grid grid-cols-[80px_1fr_1fr] gap-1">
            <div />
            <div className="text-center text-xs font-medium text-muted-foreground py-2">
              Predicted Positive
            </div>
            <div className="text-center text-xs font-medium text-muted-foreground py-2">
              Predicted Negative
            </div>
          </div>
          <div className="grid grid-cols-[80px_1fr_1fr] gap-1">
            <div className="flex items-center text-xs font-medium text-muted-foreground">
              Actual Positive
            </div>
            <div
              className={`${getIntensity(truePositive)} rounded-md p-4 text-center border border-green-500/30`}
              data-testid="matrix-tp"
            >
              <div className="text-2xl font-semibold font-mono text-green-700 dark:text-green-400">
                {truePositive}
              </div>
              <div className="text-xs text-muted-foreground mt-1">True Positive</div>
            </div>
            <div
              className={`${getIntensity(falseNegative)} rounded-md p-4 text-center border border-red-500/30`}
              data-testid="matrix-fn"
            >
              <div className="text-2xl font-semibold font-mono text-red-700 dark:text-red-400">
                {falseNegative}
              </div>
              <div className="text-xs text-muted-foreground mt-1">False Negative</div>
            </div>
          </div>
          <div className="grid grid-cols-[80px_1fr_1fr] gap-1">
            <div className="flex items-center text-xs font-medium text-muted-foreground">
              Actual Negative
            </div>
            <div
              className={`${getIntensity(falsePositive)} rounded-md p-4 text-center border border-orange-500/30`}
              data-testid="matrix-fp"
            >
              <div className="text-2xl font-semibold font-mono text-orange-700 dark:text-orange-400">
                {falsePositive}
              </div>
              <div className="text-xs text-muted-foreground mt-1">False Positive</div>
            </div>
            <div
              className={`${getIntensity(trueNegative)} rounded-md p-4 text-center border border-green-500/30`}
              data-testid="matrix-tn"
            >
              <div className="text-2xl font-semibold font-mono text-green-700 dark:text-green-400">
                {trueNegative}
              </div>
              <div className="text-xs text-muted-foreground mt-1">True Negative</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
