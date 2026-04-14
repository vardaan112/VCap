import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AllocationChart } from "@/components/charts/allocation-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { MacroPulseStrip } from "@/components/dashboard/macro-pulse";
import { SeverityBadge, HorizonBadge } from "@/components/risk/risk-badges";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatPct } from "@/lib/format";
import {
  ALLOCATION,
  DASHBOARD_ALERTS,
  LONG_TERM_RISKS,
  PORTFOLIO_CHANGE_PCT,
  PORTFOLIO_HEALTH,
  PORTFOLIO_TOTAL,
  SHORT_TERM_RISKS,
  WHAT_CHANGED_SUMMARY,
} from "@/lib/mock-data";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
        <MacroPulseStrip />

        <div className="grid gap-6 lg:grid-cols-3">
          <PremiumCard className="lg:col-span-2">
            <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4 pb-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Total portfolio value
                </p>
                <CardTitle className="mt-2 font-display text-4xl tabular-nums text-foreground md:text-5xl">
                  {formatCurrency(PORTFOLIO_TOTAL)}
                </CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">
                  Week to date{" "}
                  <span className="tabular-nums text-accent">
                    {formatPct(PORTFOLIO_CHANGE_PCT)}
                  </span>
                </p>
              </div>
              <Sparkline />
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Portfolio health
                </p>
                <div className="mt-3 flex items-end gap-3">
                  <span className="font-display text-5xl tabular-nums text-primary">
                    {PORTFOLIO_HEALTH}
                  </span>
                  <span className="pb-2 text-sm text-muted-foreground">
                    / 100 composite
                  </span>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Short-term risk</span>
                    <span className="tabular-nums">62</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-risk-medium/80"
                      style={{ width: "62%" }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Long-term risk</span>
                    <span className="tabular-nums">48</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-accent/70"
                      style={{ width: "48%" }}
                    />
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-border/60 bg-muted/10 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Asset allocation
                </p>
                <AllocationChart />
                <div className="mt-2 grid max-h-28 grid-cols-2 gap-x-4 gap-y-1 overflow-auto text-xs">
                  {ALLOCATION.map((a) => (
                    <div key={a.name} className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: a.color }}
                      />
                      <span className="truncate text-muted-foreground">
                        {a.name}
                      </span>
                      <span className="ml-auto tabular-nums text-foreground">
                        {a.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </PremiumCard>

          <PremiumCard>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                Top risk alerts
                <Button variant="accent" size="sm" asChild>
                  <Link href="/risk">View all</Link>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {DASHBOARD_ALERTS.map((a) => (
                <Link
                  key={a.id}
                  href="/risk"
                  className="block rounded-lg border border-transparent p-3 transition-colors hover:border-border hover:bg-muted/20"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <SeverityBadge severity={a.severity} />
                    <HorizonBadge horizon={a.horizon} />
                  </div>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {a.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {a.summary}
                  </p>
                  <p className="mt-2 text-xs tabular-nums text-primary">
                    ~{formatCurrency(a.exposureUsd, true)} at risk
                  </p>
                </Link>
              ))}
            </CardContent>
          </PremiumCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <PremiumCard className="border-accent/20 bg-gradient-to-br from-card to-copilot-tint/5 lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-accent" />
                What changed
                <span className="ml-auto text-xs font-normal text-muted-foreground">
                  {WHAT_CHANGED_SUMMARY.updatedAt}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {WHAT_CHANGED_SUMMARY.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span className="leading-relaxed text-foreground/90">{b}</span>
                  </li>
                ))}
              </ul>
              <Separator className="my-6" />
              <Button variant="outline" size="sm" asChild>
                <Link href="/copilot" className="gap-2">
                  Ask Copilot to elaborate
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </PremiumCard>

          <div className="flex flex-col gap-6">
            <PremiumCard>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Short-term risks</CardTitle>
                <p className="text-xs text-muted-foreground">0–90 days</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {SHORT_TERM_RISKS.map((r) => (
                  <div key={r.theme} className="rounded-md border border-border/50 bg-muted/10 p-3">
                    <p className="text-sm font-medium text-foreground">{r.theme}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{r.note}</p>
                    <p className="mt-2 text-xs tabular-nums text-primary">
                      {formatCurrency(r.exposureUsd, true)} exposure
                    </p>
                  </div>
                ))}
              </CardContent>
            </PremiumCard>
            <PremiumCard>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Long-term risks</CardTitle>
                <p className="text-xs text-muted-foreground">Structural themes</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {LONG_TERM_RISKS.map((r) => (
                  <div key={r.theme} className="rounded-md border border-border/50 bg-muted/10 p-3">
                    <p className="text-sm font-medium text-foreground">{r.theme}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{r.note}</p>
                    <p className="mt-2 text-xs tabular-nums text-accent">
                      {formatCurrency(r.exposureUsd, true)} exposure
                    </p>
                  </div>
                ))}
              </CardContent>
            </PremiumCard>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
