import { Badge } from "@/components/ui/badge";
import type { RiskSeverity, TimeHorizon } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const severityVariant: Record<RiskSeverity, "low" | "medium" | "high"> = {
  low: "low",
  medium: "medium",
  high: "high",
};

const horizonLabel: Record<TimeHorizon, string> = {
  near: "0–90d",
  mid: "3–18m",
  long: "18m+",
};

export function SeverityBadge({
  severity,
  className,
}: {
  severity: RiskSeverity;
  className?: string;
}) {
  return (
    <Badge
      variant={severityVariant[severity]}
      className={cn("tabular-nums uppercase tracking-wide", className)}
    >
      {severity}
    </Badge>
  );
}

export function HorizonBadge({
  horizon,
  className,
}: {
  horizon: TimeHorizon;
  className?: string;
}) {
  return (
    <Badge variant="outline" className={cn("text-muted-foreground", className)}>
      {horizonLabel[horizon]}
    </Badge>
  );
}
