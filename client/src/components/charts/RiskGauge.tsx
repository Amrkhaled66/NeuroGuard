import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RiskGaugeProps {
  value: number;
  predictedWindow?: string;
}

export function RiskGauge({ value, predictedWindow }: RiskGaugeProps) {
  const getRiskLevel = () => {
    if (value >= 0.8) return { label: "Critical", color: "bg-red-500", textColor: "text-red-500" };
    if (value >= 0.6) return { label: "High", color: "bg-orange-500", textColor: "text-orange-500" };
    if (value >= 0.4) return { label: "Moderate", color: "bg-yellow-500", textColor: "text-yellow-500" };
    return { label: "Low", color: "bg-green-500", textColor: "text-green-500" };
  };

  const risk = getRiskLevel();
  const angle = (value * 180) - 90;
  const circumference = Math.PI * 80;
  const strokeDashoffset = circumference * (1 - value);

  return (
    <Card data-testid="risk-gauge">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Current Risk Score</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="relative w-40 h-24">
          <svg viewBox="0 0 100 55" className="w-full h-full overflow-visible">
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke={value >= 0.8 ? "#ef4444" : value >= 0.6 ? "#f97316" : value >= 0.4 ? "#eab308" : "#22c55e"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.5s ease" }}
            />
            <line
              x1="50"
              y1="50"
              x2="50"
              y2="20"
              stroke="hsl(var(--foreground))"
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${angle} 50 50)`}
              style={{ transition: "transform 0.5s ease" }}
            />
            <circle cx="50" cy="50" r="4" fill="hsl(var(--foreground))" />
          </svg>
        </div>
        <div className="text-center mt-2">
          <div className={`text-4xl font-bold font-mono ${risk.textColor}`} data-testid="risk-value">
            {(value * 100).toFixed(0)}%
          </div>
          <Badge
            variant="secondary"
            className={`mt-2 ${risk.color} text-white`}
          >
            {risk.label} Risk
          </Badge>
        </div>
        {predictedWindow && (
          <div className="mt-4 text-center">
            <p className="text-xs text-muted-foreground">Predicted Seizure Window</p>
            <p className="text-sm font-medium font-mono mt-1">{predictedWindow}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
