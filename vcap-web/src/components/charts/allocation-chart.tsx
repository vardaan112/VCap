"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { ALLOCATION } from "@/lib/mock-data";
import { useMounted } from "@/hooks/use-mounted";

const data = ALLOCATION.map((d) => ({
  name: d.name,
  value: d.value,
  color: d.color,
}));

export function AllocationChart() {
  const mounted = useMounted();
  if (!mounted) {
    return <div className="h-[280px] w-full min-w-0 rounded-lg bg-muted/20" />;
  }
  return (
    <div className="h-[280px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={72}
            outerRadius={108}
            paddingAngle={2}
            dataKey="value"
            stroke="hsl(220 16% 10%)"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const p = payload[0].payload as (typeof data)[0];
              return (
                <div className="rounded-md border border-border bg-popover px-3 py-2 text-sm shadow-md">
                  <div className="font-medium text-foreground">{p.name}</div>
                  <div className="tabular-nums text-muted-foreground">
                    {p.value}% of book
                  </div>
                </div>
              );
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
