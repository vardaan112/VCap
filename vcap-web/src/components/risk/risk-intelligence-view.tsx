"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SeverityBadge, HorizonBadge } from "@/components/risk/risk-badges";
import { useRiskOverview } from "@/hooks/useRiskOverview";
import {
  ASSETS,
  CARE_ABOUT_NOW,
  RISK_FEED,
  SCENARIOS,
  type RiskFeedItem,
  type RiskSeverity,
  type TimeHorizon,
} from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Compass, Filter } from "lucide-react";
import { GeographicHeatMap } from "@/components/risk/geographic-heat-map";
import { buildGeographicHeatmapModel } from "@/lib/geographic-heat-map";

const ALL = "__all__";

export function RiskIntelligenceView() {
  const [severity, setSeverity] = useState<string>(ALL);
  const [horizon, setHorizon] = useState<string>(ALL);
  const overview = useRiskOverview();

  const filtered = useMemo(() => {
    return RISK_FEED.filter((r) => {
      if (severity !== ALL && r.severity !== severity) return false;
      if (horizon !== ALL && r.horizon !== horizon) return false;
      return true;
    });
  }, [severity, horizon]);

  const geoHeat = useMemo(
    () =>
      buildGeographicHeatmapModel({
        enabled: overview.enabled,
        loading: overview.loading,
        highRiskGeographies: overview.highRiskGeographies,
        topRiskyAssets: overview.topRiskyAssets,
      }),
    [
      overview.enabled,
      overview.loading,
      overview.highRiskGeographies,
      overview.topRiskyAssets,
    ]
  );

  const geoSubtitle =
    geoHeat.source === "portfolio"
      ? "Aggregated from linked asset geographies and alert severity across the book."
      : geoHeat.source === "blended"
        ? "Live portfolio signal with reference regions to complete coverage."
        : "Reference concentration pattern — connect ontology for live geographic aggregation.";

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
      {overview.enabled && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <PremiumCard>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Top risky assets</CardTitle>
              <p className="text-xs text-muted-foreground">
                From linked ontology alerts ·{" "}
                {overview.loading ? "loading…" : "live"}
              </p>
            </CardHeader>
            <CardContent className="space-y-2">
              {overview.topRiskyAssets.map((a) => (
                <Link
                  key={a.assetId}
                  href={`/portfolio/${a.assetId}`}
                  className="flex items-center justify-between gap-2 rounded-md border border-border/50 bg-muted/10 px-3 py-2 text-sm transition-colors hover:bg-muted/25"
                >
                  <span className="min-w-0 truncate font-medium text-foreground">
                    {a.name}
                  </span>
                  <SeverityBadge severity={a.severity} />
                </Link>
              ))}
              {overview.topRiskyAssets.length === 0 && (
                <p className="text-xs text-muted-foreground">No positions ranked.</p>
              )}
            </CardContent>
          </PremiumCard>
          <PremiumCard>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Newest alerts</CardTitle>
              <p className="text-xs text-muted-foreground">Across portfolio assets</p>
            </CardHeader>
            <CardContent className="space-y-2">
              {overview.newestAlerts.slice(0, 6).map((al) => (
                <Link
                  key={`${al.assetId}-${al.id}`}
                  href={`/portfolio/${al.assetId}`}
                  className="block rounded-md border border-border/50 bg-muted/5 px-3 py-2 text-left transition-colors hover:bg-muted/20"
                >
                  <div className="flex items-center gap-2">
                    <SeverityBadge severity={al.severity} />
                    <span className="text-[11px] text-muted-foreground">{al.dateLabel}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-foreground">{al.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{al.assetName}</p>
                </Link>
              ))}
              {overview.newestAlerts.length === 0 && (
                <p className="text-xs text-muted-foreground">No linked alerts.</p>
              )}
            </CardContent>
          </PremiumCard>
          <PremiumCard>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Assets requiring action</CardTitle>
              <p className="text-xs text-muted-foreground">
                Open recommendations, generated actions, or high-severity attention
              </p>
            </CardHeader>
            <CardContent className="space-y-2">
              {overview.assetsRequiringAction.map((a) => (
                <Link
                  key={a.assetId}
                  href={`/portfolio/${a.assetId}`}
                  className="block rounded-md border border-border/50 bg-muted/10 px-3 py-2 text-sm transition-colors hover:bg-muted/25"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0 truncate font-medium">{a.assetName}</span>
                    <SeverityBadge severity={a.severity} />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs font-medium text-foreground/95">
                    {a.primary.title}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                    <span className="tabular-nums">{a.primary.priority}</span>
                    {a.primary.rationale ? (
                      <span className="line-clamp-1">{a.primary.rationale}</span>
                    ) : null}
                  </div>
                </Link>
              ))}
              {overview.assetsRequiringAction.length === 0 && (
                <p className="text-xs text-muted-foreground">No assets requiring action right now.</p>
              )}
            </CardContent>
          </PremiumCard>
          <PremiumCard>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">High-risk geographies</CardTitle>
              <p className="text-xs text-muted-foreground">By alert severity</p>
            </CardHeader>
            <CardContent className="space-y-2">
              {overview.highRiskGeographies.map((g) => (
                <div
                  key={g.geography}
                  className="flex items-center justify-between gap-2 rounded-md border border-border/50 bg-muted/5 px-3 py-2 text-sm"
                >
                  <span className="min-w-0 truncate text-foreground">{g.geography}</span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="text-[11px] text-muted-foreground">
                      {g.assetCount} pos
                    </span>
                    <SeverityBadge severity={g.maxSeverity} />
                  </span>
                </div>
              ))}
            </CardContent>
          </PremiumCard>
        </div>
      )}

      <PremiumCard className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Compass className="h-4 w-4 text-primary" />
            What should I care about now?
          </CardTitle>
          <p className="text-xs text-muted-foreground">{CARE_ABOUT_NOW.asOf}</p>
        </CardHeader>
        <CardContent>
          <p className="max-w-3xl text-sm leading-relaxed text-foreground/90">
            {CARE_ABOUT_NOW.summary}
          </p>
        </CardContent>
      </PremiumCard>

      <div className="grid gap-6 xl:grid-cols-5">
        <PremiumCard className="xl:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Scenario analysis</CardTitle>
            <p className="text-xs text-muted-foreground">
              Illustrative shocks · not forecasts
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {SCENARIOS.map((s) => (
              <div
                key={s.id}
                className="rounded-lg border border-border/60 bg-muted/10 p-4 transition-colors hover:border-border"
              >
                <p className="text-sm font-medium text-foreground">{s.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.description}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                  <span className="tabular-nums text-primary">
                    ~{formatCurrency(s.affectedUsd, true)} touched
                  </span>
                  <span className="text-muted-foreground">
                    {s.assetCount} linked positions
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </PremiumCard>

        <PremiumCard className="overflow-hidden xl:col-span-3">
          <CardHeader className="flex flex-col gap-4 border-b border-border/60 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base">Live alert feed</CardTitle>
              <p className="text-xs text-muted-foreground">Mock stream · UI only</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Filter className="h-3.5 w-3.5" />
                Filters
              </span>
              <FilterPill
                active={severity === ALL}
                onClick={() => setSeverity(ALL)}
                label="All severity"
              />
              {(["high", "medium", "low"] as RiskSeverity[]).map((sev) => (
                <FilterPill
                  key={sev}
                  active={severity === sev}
                  onClick={() => setSeverity(sev)}
                  label={sev}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {(["near", "mid", "long"] as TimeHorizon[]).map((h) => (
                <FilterPill
                  key={h}
                  active={horizon === h}
                  onClick={() => setHorizon(horizon === h ? ALL : h)}
                  label={
                    h === "near" ? "0–90d" : h === "mid" ? "3–18m" : "18m+"
                  }
                />
              ))}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[520px]">
              <div className="flex flex-col gap-1 p-4">
                <AnimatePresence initial={false}>
                  {filtered.map((item) => (
                    <FeedRow key={item.id} item={item} />
                  ))}
                </AnimatePresence>
                {filtered.length === 0 && (
                  <p className="py-12 text-center text-sm text-muted-foreground">
                    No alerts match these filters.
                  </p>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </PremiumCard>
      </div>

      <PremiumCard>
        <CardHeader className="space-y-1.5 pb-2">
          <CardTitle className="text-base">Geographic heat map</CardTitle>
          <p className="text-xs leading-relaxed text-muted-foreground">{geoSubtitle}</p>
        </CardHeader>
        <CardContent className="pt-1">
          <GeographicHeatMap
            hotspots={geoHeat.hotspots}
            loading={overview.enabled && overview.loading}
            source={geoHeat.source}
          />
        </CardContent>
      </PremiumCard>
    </div>
  );
}

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "outline"}
      size="sm"
      className={cn(
        "h-8 rounded-full px-3 text-xs",
        active && "border-primary/30 bg-primary/10 text-primary"
      )}
      onClick={onClick}
    >
      {label}
    </Button>
  );
}

function FeedRow({ item }: { item: RiskFeedItem }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="rounded-lg border border-border/60 bg-muted/5 p-4 transition-colors hover:border-border hover:bg-muted/15"
    >
      <div className="flex flex-wrap items-center gap-2">
        <SeverityBadge severity={item.severity} />
        <HorizonBadge horizon={item.horizon} />
        <span className="rounded-md border border-border/60 bg-card px-2 py-0.5 text-[11px] text-muted-foreground">
          {item.category}
        </span>
        <span className="ml-auto text-[11px] tabular-nums text-muted-foreground">
          {item.updatedAt}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium text-foreground">{item.title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{item.summary}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs tabular-nums text-primary">
          ~{formatCurrency(item.exposureUsd, true)} exposure
        </span>
        <Separator orientation="vertical" className="h-3" />
        <span className="text-[11px] text-muted-foreground">Source: {item.source}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {item.assetIds.map((id) => {
          const a = ASSETS.find((x) => x.id === id);
          if (!a) return null;
          return (
            <Button key={id} variant="ghost" size="sm" className="h-7 px-2 text-xs" asChild>
              <Link href={`/portfolio/${id}`}>{a.name}</Link>
            </Button>
          );
        })}
      </div>
    </motion.div>
  );
}
