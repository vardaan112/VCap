import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { REPORTS } from "@/lib/mock-data";
import { Download, FileBarChart, Presentation } from "lucide-react";

export default function ReportsPage() {
  return (
    <AppShell title="Reports & insights">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-2">
          <PremiumCard>
            <CardHeader>
              <CardTitle className="font-display text-2xl">Quarterly pack</CardTitle>
              <p className="text-sm text-muted-foreground">
                Board-ready summaries with risk, liquidity, and scenario snapshots.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-dashed border-border/80 bg-muted/10 p-8 text-center">
                <Presentation className="mx-auto h-10 w-10 text-primary opacity-80" />
                <p className="mt-4 text-sm text-muted-foreground">
                  Preview renders here when export service is connected.
                </p>
                <Button className="mt-6" variant="secondary" type="button" disabled>
                  Generate deck (mock)
                </Button>
              </div>
            </CardContent>
          </PremiumCard>
          <PremiumCard>
            <CardHeader>
              <CardTitle className="font-display text-2xl">Trend analysis</CardTitle>
              <p className="text-sm text-muted-foreground">
                Rolling concentration, HHI, and macro beta vs IPS bands.
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex h-[200px] items-end justify-between gap-2 rounded-lg border border-border/60 bg-muted/10 px-4 pb-4 pt-8">
                {[42, 48, 45, 52, 49, 55, 51, 58, 54, 61, 57, 62].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/20 to-primary/60"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Illustrative 12-month risk score path
              </p>
            </CardContent>
          </PremiumCard>
        </div>

        <PremiumCard>
          <CardHeader>
            <CardTitle className="text-base">Library</CardTitle>
            <p className="text-xs text-muted-foreground">
              Downloadable artifacts · mock actions
            </p>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REPORTS.map((r) => (
              <div
                key={r.id}
                className="group flex flex-col rounded-lg border border-border/60 bg-muted/5 p-4 transition-all hover:border-primary/25 hover:shadow-card-hover"
              >
                <FileBarChart className="h-8 w-8 text-primary/90" />
                <p className="mt-3 text-sm font-medium text-foreground">{r.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.period}</p>
                <span className="mt-2 inline-flex w-fit rounded-md border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                  {r.type}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-4 justify-start gap-2 px-0 text-xs text-primary hover:text-primary"
                  asChild
                >
                  <Link href="/dashboard">
                    <Download className="h-3.5 w-3.5" />
                    Download (mock)
                  </Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </PremiumCard>
      </div>
    </AppShell>
  );
}
