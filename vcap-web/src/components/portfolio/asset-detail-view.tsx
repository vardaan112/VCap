"use client";

import { useMemo } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskRadarChart } from "@/components/charts/risk-radar-chart";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SeverityBadge } from "@/components/risk/risk-badges";
import { formatCurrency } from "@/lib/format";
import { useAssetDetail } from "@/hooks/useAssetDetail";
import { AssetLocationMap } from "@/components/portfolio/asset-location-map";
import { signInWithFoundry } from "@/lib/foundry/auth";
import {
  getMissingFoundryEnvVars,
  isFoundryConfigured,
} from "@/lib/foundry/config";
import {
  ArrowLeft,
  Building2,
  Globe2,
  MapPin,
  Network,
  Sparkles,
} from "lucide-react";
import { FoundryRiskSummaryBody } from "@/components/portfolio/foundry-risk-summary";

export function AssetDetailView({ assetId }: { assetId: string }) {
  const detail = useAssetDetail(assetId);

  const title = detail.loading && !detail.name ? "Asset" : detail.name || assetId;

  const copilotHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set("assetId", assetId);
    const name = detail.name?.trim();
    if (name) params.set("assetName", name);
    return `/copilot?${params.toString()}`;
  }, [assetId, detail.name]);

  return (
    <AppShell title={title}>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/portfolio" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Portfolio
            </Link>
          </Button>
          <Button variant="outline" size="sm" className="h-8 gap-1.5 border-accent/25 bg-accent/5" asChild>
            <Link href={copilotHref}>
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Ask in Copilot
            </Link>
          </Button>
          <span className="text-xs text-muted-foreground">{detail.assetType}</span>
          {!detail.loading && <SeverityBadge severity={detail.severity} />}
        </div>

        {detail.isMockFallback && (
          <PremiumCard className="border-border/80 bg-muted/20">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">
                No object in your Foundry ontology matches this portfolio id (
                <span className="font-mono text-foreground">{assetId}</span>
                ). Showing the same illustrative asset data as the rest of the demo.
              </p>
            </CardContent>
          </PremiumCard>
        )}

        {detail.error && (
          <PremiumCard className="border-risk-high/30">
            <CardContent className="p-6">
              <p className="text-sm text-risk-high">{detail.error}</p>
              {!isFoundryConfigured() && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Missing: {getMissingFoundryEnvVars().join(", ") || "(unknown)"}
                </p>
              )}
              {isFoundryConfigured() && (
                <Button
                  className="mt-4"
                  variant="secondary"
                  type="button"
                  onClick={() => void signInWithFoundry()}
                >
                  Sign in with Foundry
                </Button>
              )}
              <Button className="mt-2" variant="ghost" size="sm" type="button" onClick={() => detail.refetch()}>
                Retry
              </Button>
            </CardContent>
          </PremiumCard>
        )}

        {detail.loading && !detail.error && (
          <p className="text-sm text-muted-foreground">Loading asset…</p>
        )}

        {!detail.loading && !detail.error && (
          <>
            <div className="grid gap-6 lg:grid-cols-3">
              <PremiumCard className="lg:col-span-2">
                <CardHeader>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Position overview
                  </p>
                  <CardTitle className="mt-2 font-display text-3xl tabular-nums md:text-4xl">
                    {formatCurrency(detail.valueUsd)}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {detail.pctOfBook != null ? (
                      <>
                        <span className="tabular-nums text-foreground">
                          {detail.pctOfBook.toFixed(1)}%
                        </span>{" "}
                        of portfolio AUM · Liquidity{" "}
                      </>
                    ) : (
                      <>Liquidity </>
                    )}
                    <span className="text-foreground">{detail.liquidityLabel}</span>
                  </p>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <div className="flex gap-3 rounded-lg border border-border/60 bg-muted/10 p-4">
                    <Globe2 className="h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Geography
                      </p>
                      <p className="mt-1 text-sm text-foreground">{detail.geography}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 rounded-lg border border-border/60 bg-muted/10 p-4">
                    <Building2 className="h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Sector
                      </p>
                      <p className="mt-1 text-sm text-foreground">{detail.sector}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 rounded-lg border border-border/60 bg-muted/10 p-4 sm:col-span-2">
                    <Network className="h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Ownership
                      </p>
                      <p className="mt-1 text-sm text-foreground">{detail.ownership}</p>
                    </div>
                  </div>
                </CardContent>
              </PremiumCard>

              <PremiumCard>
                <CardHeader>
                  <CardTitle className="text-base">Key risk</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm font-medium text-foreground">{detail.topRisk}</p>
                  <p className="text-xs text-muted-foreground">
                    {detail.isMockFallback
                      ? "Illustrative timeline (same mock data as the portfolio list)."
                      : "Linked alerts and signals from your Foundry ontology."}
                  </p>
                  <Separator />
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href="/risk">Open in risk center</Link>
                  </Button>
                </CardContent>
              </PremiumCard>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <PremiumCard>
                <CardHeader>
                  <CardTitle className="text-base">Risk radar</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {detail.riskRadarHeadline ||
                      "Derived from exposure, liquidity, and linked signals"}
                  </p>
                </CardHeader>
                <CardContent>
                  {detail.riskRadarLoading && (
                    <p className="mb-2 text-xs text-muted-foreground">
                      Loading risk radar…
                    </p>
                  )}
                  {detail.riskRadarError && detail.riskRadarUsedFallback && (
                    <div className="mb-3 space-y-1.5 rounded-md border border-risk-high/25 bg-risk-high/5 p-3">
                      <p className="text-xs text-risk-high/90">
                        Risk radar could not be loaded — showing derived fallback.
                      </p>
                      <p className="break-words font-mono text-[10px] leading-snug text-muted-foreground">
                        {detail.riskRadarError}
                      </p>
                    </div>
                  )}
                  <RiskRadarChart data={detail.riskRadarChart} />
                  {detail.riskRadarEvidence ? (
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {detail.riskRadarEvidence}
                    </p>
                  ) : null}
                </CardContent>
              </PremiumCard>

              <PremiumCard>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-accent" />
                    Location context
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {detail.locationContext ? (
                    (() => {
                      const loc = detail.locationContext;
                      return (
                    <>
                      {loc.latitude != null &&
                      loc.longitude != null ? (
                        <AssetLocationMap
                          mapKey={`${assetId}-${loc.locationRiskScore}-${loc.haloRadiusMeters}`}
                          context={loc}
                        />
                      ) : (
                        <div className="flex h-48 flex-col items-center justify-center gap-2 rounded-lg border border-border/70 bg-muted/15 px-4 text-center">
                          <MapPin className="h-6 w-6 text-muted-foreground/60" />
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            No location coordinates available for this asset.
                            Geography and linked signals still apply to the book.
                          </p>
                        </div>
                      )}
                      <ul className="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                        {loc.locationSummary.map((line, i) => (
                          <li key={i} className="flex gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-white/10"
                              style={{
                                backgroundColor: loc.mapMarkerColor,
                              }}
                              title={`Location risk ${loc.locationRiskScore}/100`}
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                      );
                    })()
                  ) : (
                    <p className="text-xs text-muted-foreground">Preparing location…</p>
                  )}
                  {detail.locationNote ? (
                    <p className="text-sm leading-relaxed text-muted-foreground border-t border-border/40 pt-3">
                      {detail.locationNote}
                    </p>
                  ) : null}
                  <SignalList label="Weather signals" items={detail.weatherSignals} />
                  <SignalList label="Climate risk (county)" items={detail.climateRisks} />
                  <SignalList label="Geopolitical signals" items={detail.geoSignals} />
                </CardContent>
              </PremiumCard>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <PremiumCard className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">Alerts & events</CardTitle>
                </CardHeader>
                <CardContent>
                  {detail.alertsTimeline.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No recent alerts or events
                    </p>
                  ) : (
                    <div className="relative space-y-0 pl-4 before:absolute before:left-[5px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border">
                      {detail.alertsTimeline.map((ev) => (
                        <div key={ev.id} className="relative pb-8 last:pb-0">
                          <span className="absolute -left-[11px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
                          <div className="flex flex-wrap items-center gap-2">
                            {ev.dateLabel ? (
                              <span className="text-xs tabular-nums text-muted-foreground">
                                {ev.dateLabel}
                              </span>
                            ) : null}
                            <span className="rounded border border-border/60 bg-muted/30 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                              {ev.sourceType}
                            </span>
                            <SeverityBadge severity={ev.severity} />
                          </div>
                          <p className="mt-1 text-sm font-medium text-foreground">{ev.title}</p>
                          {ev.description ? (
                            <p className="mt-1 text-xs text-muted-foreground">{ev.description}</p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </PremiumCard>

              <div className="flex flex-col gap-6">
                <PremiumCard className="border-accent/20 bg-gradient-to-br from-card to-copilot-tint/5">
                  <CardHeader>
                    <CardTitle className="text-base text-accent">AI explanation</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {detail.isMockFallback
                        ? "Illustrative narrative · not investment advice"
                        : "Risk summary from your Foundry ontology · not investment advice"}
                    </p>
                  </CardHeader>
                  <CardContent>
                    {detail.mockNarrative ? (
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {detail.mockNarrative}
                      </p>
                    ) : (
                      <>
                        {detail.aiSummaryLoading && (
                          <p className="text-sm text-muted-foreground">Generating summary…</p>
                        )}
                        {detail.aiSummaryError && (
                          <p className="text-sm text-risk-high">{detail.aiSummaryError}</p>
                        )}
                        {!detail.aiSummaryLoading && !detail.aiSummaryError && detail.aiSummary && (
                          <FoundryRiskSummaryBody text={detail.aiSummary} />
                        )}
                        {!detail.aiSummaryLoading && !detail.aiSummaryError && !detail.aiSummary && (
                          <p className="text-sm text-muted-foreground">No summary returned.</p>
                        )}
                      </>
                    )}
                  </CardContent>
                </PremiumCard>
                <PremiumCard>
                  <CardHeader>
                    <CardTitle className="text-base">Suggested actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {detail.suggestedActions.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        No suggested actions.
                      </p>
                    ) : (
                      <ul className="space-y-3">
                        {detail.suggestedActions.map((r) => (
                          <li key={r.id} className="flex gap-3 text-sm text-muted-foreground">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                            <span>
                              <span className="font-medium text-foreground">{r.title}</span>
                              {r.priority ? (
                                <span className="ml-2 text-[11px] uppercase text-muted-foreground">
                                  {r.priority}
                                </span>
                              ) : null}
                              {r.actionText ? (
                                <>
                                  <br />
                                  {r.actionText}
                                </>
                              ) : null}
                              {r.rationale ? (
                                <span className="mt-1 block text-xs text-muted-foreground/90">
                                  {r.rationale}
                                </span>
                              ) : null}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </PremiumCard>
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}

function SignalList({
  label,
  items,
}: {
  label: string;
  items: { id: string; title: string; subtitle?: string }[];
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <ul className="mt-2 space-y-1.5 text-xs text-foreground/90">
        {items.slice(0, 6).map((i) => (
          <li key={i.id}>
            {i.title}
            {i.subtitle ? (
              <span className="text-muted-foreground"> · {i.subtitle}</span>
            ) : null}
          </li>
        ))}
        {items.length > 6 && (
          <li className="text-muted-foreground">+{items.length - 6} more</li>
        )}
      </ul>
    </div>
  );
}
