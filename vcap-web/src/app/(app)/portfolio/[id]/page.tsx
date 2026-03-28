import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskRadarChart } from "@/components/charts/risk-radar-chart";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SeverityBadge } from "@/components/risk/risk-badges";
import { ASSETS } from "@/lib/mock-data";
import { getAssetDetail, getTimelineForAsset } from "@/lib/asset-detail";
import { formatCurrency } from "@/lib/format";
import {
  ArrowLeft,
  Building2,
  Globe2,
  MapPin,
  Network,
} from "lucide-react";

export function generateStaticParams() {
  return ASSETS.map((a) => ({ id: a.id }));
}

export default function AssetDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const base = ASSETS.find((a) => a.id === params.id);
  if (!base) notFound();
  const detail = getAssetDetail(base);
  const timeline = getTimelineForAsset(base.id);

  return (
    <AppShell title={detail.name}>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/portfolio" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Portfolio
            </Link>
          </Button>
          <span className="text-xs text-muted-foreground">{detail.type}</span>
          <SeverityBadge severity={detail.severity} />
        </div>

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
                <span className="tabular-nums text-foreground">
                  {detail.pctOfBook.toFixed(1)}%
                </span>{" "}
                of consolidated book · Liquidity{" "}
                <span className="text-foreground">{detail.liquidity}</span>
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
                Severity reflects modeled impact vs book policy and liquidity terms.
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
                Factor scores (0–100) · illustrative model
              </p>
            </CardHeader>
            <CardContent>
              <RiskRadarChart data={detail.radar} />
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
              {detail.locationNote ? (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {detail.locationNote}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No physical map overlay for this sleeve in the mock dataset.
                </p>
              )}
              <div className="relative h-48 overflow-hidden rounded-lg border border-border/80 map-placeholder-grid bg-muted/20">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-primary/10" />
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1">
                  <span className="h-3 w-3 rounded-full border-2 border-primary bg-primary/40 shadow-[0_0_24px_hsl(43_48%_58%_/_0.5)]" />
                  <span className="rounded-md border border-border/80 bg-card/90 px-2 py-1 text-[10px] text-muted-foreground">
                    Map preview · connect data to enable
                  </span>
                </div>
              </div>
            </CardContent>
          </PremiumCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <PremiumCard className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Alerts & events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-0 pl-4 before:absolute before:left-[5px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border">
                {timeline.map((ev) => (
                  <div key={ev.id} className="relative pb-8 last:pb-0">
                    <span className="absolute -left-[11px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {ev.date}
                      </span>
                      <SeverityBadge severity={ev.severity} />
                    </div>
                    <p className="mt-1 text-sm font-medium text-foreground">{ev.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{ev.detail}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </PremiumCard>

          <div className="flex flex-col gap-6">
            <PremiumCard className="border-accent/20 bg-gradient-to-br from-card to-copilot-tint/5">
              <CardHeader>
                <CardTitle className="text-base text-accent">AI explanation</CardTitle>
                <p className="text-xs text-muted-foreground">
                  Interpretation · not investment advice
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {detail.aiExplanation}
                </p>
              </CardContent>
            </PremiumCard>
            <PremiumCard>
              <CardHeader>
                <CardTitle className="text-base">Suggested actions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {detail.actions.map((act, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </PremiumCard>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
