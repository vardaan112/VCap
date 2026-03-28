"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import type { RiskRadarPoint } from "@/lib/asset-detail";
import { useMounted } from "@/hooks/use-mounted";

export function RiskRadarChart({ data }: { data: RiskRadarPoint[] }) {
  const mounted = useMounted();
  if (!mounted) {
    return <div className="h-[320px] w-full min-w-0 rounded-lg bg-muted/20" />;
  }
  return (
    <div className="h-[320px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="hsl(220 12% 22%)" />
          <PolarAngleAxis
            dataKey="factor"
            tick={{ fill: "hsl(220 9% 55%)", fontSize: 11 }}
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Risk"
            dataKey="score"
            stroke="hsl(168 45% 48%)"
            fill="hsl(168 45% 48%)"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
