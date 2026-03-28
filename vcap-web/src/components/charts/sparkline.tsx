"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  YAxis,
} from "recharts";
import { useMounted } from "@/hooks/use-mounted";

const pts = [
  { v: 412 },
  { v: 418 },
  { v: 415 },
  { v: 421 },
  { v: 419 },
  { v: 424 },
  { v: 422 },
  { v: 428.65 },
];

export function Sparkline() {
  const mounted = useMounted();
  if (!mounted) {
    return <div className="h-14 w-[140px] rounded-md bg-muted/20" />;
  }
  return (
    <div className="h-14 w-[140px] min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={pts} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="spFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(43 48% 58%)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="hsl(43 48% 58%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis domain={["dataMin - 2", "dataMax + 2"]} hide />
          <Area
            type="monotone"
            dataKey="v"
            stroke="hsl(43 48% 58%)"
            strokeWidth={2}
            fill="url(#spFill)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
