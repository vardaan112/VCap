"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { SeverityBadge } from "@/components/risk/risk-badges";
import { ASSETS, type AssetType } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";
import { useRiskOverview } from "@/hooks/useRiskOverview";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";

type SortKey = "name" | "valueUsd" | "pctOfBook" | "type" | "geography";

const ALL = "__all__";

function uniq<T>(arr: T[]) {
  return Array.from(new Set(arr));
}

export function PortfolioView() {
  const mounted = useMounted();
  const riskOverview = useRiskOverview();
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>(ALL);
  const [geo, setGeo] = useState<string>(ALL);
  const [sector, setSector] = useState<string>(ALL);
  const [entity, setEntity] = useState<string>(ALL);
  const [sortKey, setSortKey] = useState<SortKey>("valueUsd");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const types = useMemo(
    () => uniq(ASSETS.map((a) => a.type)).sort(),
    []
  );
  const geos = useMemo(
    () => uniq(ASSETS.map((a) => a.geography)).sort(),
    []
  );
  const sectors = useMemo(
    () => uniq(ASSETS.map((a) => a.sector)).sort(),
    []
  );
  const entities = useMemo(
    () => uniq(ASSETS.map((a) => a.entity)).sort(),
    []
  );

  const filtered = useMemo(() => {
    return ASSETS.filter((a) => {
      if (q.trim()) {
        const s = q.toLowerCase();
        if (
          !a.name.toLowerCase().includes(s) &&
          !a.entity.toLowerCase().includes(s) &&
          !a.sector.toLowerCase().includes(s)
        ) {
          return false;
        }
      }
      if (type !== ALL && a.type !== type) return false;
      if (geo !== ALL && a.geography !== geo) return false;
      if (sector !== ALL && a.sector !== sector) return false;
      if (entity !== ALL && a.entity !== entity) return false;
      return true;
    });
  }, [q, type, geo, sector, entity]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortKey === "valueUsd" || sortKey === "pctOfBook") {
        return (a[sortKey] - b[sortKey]) * mul;
      }
      return String(a[sortKey]).localeCompare(String(b[sortKey])) * mul;
    });
    return arr;
  }, [filtered, sortKey, sortDir]);

  const byType = useMemo(() => {
    const m = new Map<string, number>();
    for (const a of filtered) {
      m.set(a.type, (m.get(a.type) ?? 0) + a.valueUsd);
    }
    return Array.from(m.entries())
      .map(([name, value]) => ({ name, value: value / 1e6 }))
      .sort((x, y) => y.value - x.value);
  }, [filtered]);

  const byGeo = useMemo(() => {
    const m = new Map<string, number>();
    for (const a of filtered) {
      m.set(a.geography, (m.get(a.geography) ?? 0) + a.valueUsd);
    }
    return Array.from(m.entries())
      .map(([name, value]) => ({ name, value: value / 1e6 }))
      .sort((x, y) => y.value - x.value)
      .slice(0, 6);
  }, [filtered]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "name" || key === "type" || key === "geography" ? "asc" : "desc");
    }
  }

  function SortIcon({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
    if (!active) return null;
    return dir === "asc" ? (
      <ArrowUp className="ml-1 inline h-3 w-3" />
    ) : (
      <ArrowDown className="ml-1 inline h-3 w-3" />
    );
  }

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
      {riskOverview.enabled && (
        <PremiumCard className="border-accent/15">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Risk spotlight</CardTitle>
            <p className="text-xs text-muted-foreground">
              Same ontology snapshot as Risk Intelligence — open an asset for detail
            </p>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {riskOverview.loading ? (
              <p className="text-xs text-muted-foreground">Loading cross-asset risk…</p>
            ) : (
              riskOverview.topRiskyAssets.slice(0, 5).map((a) => (
                <Button key={a.assetId} variant="outline" size="sm" className="h-8" asChild>
                  <Link
                    href={`/portfolio/${a.assetId}`}
                    className="inline-flex max-w-[240px] items-center gap-2"
                  >
                    <span className="truncate">{a.name}</span>
                    <SeverityBadge severity={a.severity} />
                  </Link>
                </Button>
              ))
            )}
          </CardContent>
        </PremiumCard>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <PremiumCard className="lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Exposure by asset class</CardTitle>
            <p className="text-xs text-muted-foreground">
              Filtered subset · USD millions
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[220px] w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byType} layout="vertical" margin={{ left: 8 }}>
                    <XAxis type="number" hide />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={140}
                      tick={{ fill: "hsl(220 9% 55%)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(220 12% 16% / 0.4)" }}
                      content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        const row = payload[0].payload as {
                          name: string;
                          value: number;
                        };
                        return (
                          <div className="rounded-md border border-border bg-popover px-3 py-2 text-sm shadow-md">
                            <div className="font-medium">{row.name}</div>
                            <div className="tabular-nums text-muted-foreground">
                              ${row.value.toFixed(1)}M
                            </div>
                          </div>
                        );
                      }}
                    />
                    <Bar
                      dataKey="value"
                      radius={[0, 6, 6, 0]}
                      fill="hsl(43 48% 58%)"
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-lg bg-muted/20" />
              )}
            </div>
          </CardContent>
        </PremiumCard>

        <PremiumCard>
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Top geographies</CardTitle>
            <p className="text-xs text-muted-foreground">By market value</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {byGeo.map((g, i) => (
              <div key={g.name} className="flex items-center gap-3">
                <span className="w-4 text-xs tabular-nums text-muted-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm text-foreground">{g.name}</div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full bg-accent/70"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(100, (g.value / (byGeo[0]?.value || 1)) * 100)}%`,
                      }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
                <span className="shrink-0 text-sm tabular-nums text-primary">
                  ${g.value.toFixed(1)}M
                </span>
              </div>
            ))}
          </CardContent>
        </PremiumCard>
      </div>

      <PremiumCard>
        <CardHeader className="space-y-4 pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <CardTitle className="text-base">Holdings</CardTitle>
              <p className="text-xs text-muted-foreground">
                {sorted.length} positions · mock data
              </p>
            </div>
            <div className="grid w-full gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:max-w-4xl">
              <Input
                placeholder="Search…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="h-9 lg:col-span-2"
              />
              <FilterSelect
                value={type}
                onChange={setType}
                placeholder="Type"
                options={types as AssetType[]}
              />
              <FilterSelect
                value={geo}
                onChange={setGeo}
                placeholder="Geography"
                options={geos}
              />
              <FilterSelect
                value={sector}
                onChange={setSector}
                placeholder="Sector"
                options={sectors}
              />
              <FilterSelect
                value={entity}
                onChange={setEntity}
                placeholder="Entity"
                options={entities}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-2">
          <Table>
            <TableHeader>
              <TableRow className="border-border/60 hover:bg-transparent">
                <TableHead className="w-[28%]">
                  <button
                    type="button"
                    className="inline-flex items-center font-medium text-muted-foreground hover:text-foreground"
                    onClick={() => toggleSort("name")}
                  >
                    Asset
                    <SortIcon active={sortKey === "name"} dir={sortDir} />
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    type="button"
                    className="inline-flex items-center font-medium text-muted-foreground hover:text-foreground"
                    onClick={() => toggleSort("type")}
                  >
                    Type
                    <SortIcon active={sortKey === "type"} dir={sortDir} />
                  </button>
                </TableHead>
                <TableHead className="text-right">
                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-end font-medium text-muted-foreground hover:text-foreground"
                    onClick={() => toggleSort("valueUsd")}
                  >
                    Value
                    <SortIcon active={sortKey === "valueUsd"} dir={sortDir} />
                  </button>
                </TableHead>
                <TableHead className="text-right">
                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-end font-medium text-muted-foreground hover:text-foreground"
                    onClick={() => toggleSort("pctOfBook")}
                  >
                    % book
                    <SortIcon active={sortKey === "pctOfBook"} dir={sortDir} />
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    type="button"
                    className="inline-flex items-center font-medium text-muted-foreground hover:text-foreground"
                    onClick={() => toggleSort("geography")}
                  >
                    Geography
                    <SortIcon active={sortKey === "geography"} dir={sortDir} />
                  </button>
                </TableHead>
                <TableHead>Risk</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((a) => (
                <TableRow key={a.id} className="group">
                  <TableCell>
                    <Link
                      href={`/portfolio/${a.id}`}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {a.name}
                    </Link>
                    <div className="text-xs text-muted-foreground">{a.entity}</div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{a.type}</TableCell>
                  <TableCell className="text-right tabular-nums text-foreground">
                    {formatCurrency(a.valueUsd)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {a.pctOfBook.toFixed(1)}%
                  </TableCell>
                  <TableCell className="text-muted-foreground">{a.geography}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <SeverityBadge severity={a.severity} />
                      <span className="text-[11px] text-muted-foreground">
                        {a.topRisk}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100" asChild>
                      <Link href={`/portfolio/${a.id}`} aria-label="Open asset">
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </PremiumCard>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={cn(
          "h-9 border-border/80 bg-muted/20 text-xs",
          value === ALL && "text-muted-foreground"
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>All {placeholder.toLowerCase()}</SelectItem>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
