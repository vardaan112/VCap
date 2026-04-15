"use client";

import { useMemo } from "react";
import { useQueries, useQueryClient } from "@tanstack/react-query";
import {
  assetRiskQueryKeys,
  STALE_AIP_MS,
  STALE_ONTOLOGY_MS,
} from "@/lib/foundry/queries";
import type { Alerts } from "@varnicap/sdk";
import {
  buildMergedActionItemsForAsset,
  executeSuggestedActions,
  loadAssetFoundation,
  loadAlertsForAsset,
  loadRecommendationsForAlerts,
  fmtDate,
  mapSeverity,
  normalizeFoundryLinkedList,
  type MergedActionItem,
} from "@/lib/foundry/risk-context";
import { isFoundryConfigured } from "@/lib/foundry/config";
import { ASSETS } from "@/lib/mock-data";
import type { RiskSeverity } from "@/lib/mock-data";

function maxSev(a: RiskSeverity, b: RiskSeverity): RiskSeverity {
  const rank: Record<RiskSeverity, number> = { low: 0, medium: 1, high: 2 };
  return rank[a] >= rank[b] ? a : b;
}

export type RiskOverviewAlertRow = {
  id: string;
  assetId: string;
  assetName: string;
  dateLabel: string;
  title: string;
  severity: RiskSeverity;
};

export type RiskOverviewAssetRow = {
  assetId: string;
  name: string;
  severity: RiskSeverity;
  geography: string;
  topRisk: string;
};

export type RiskOverviewGeoRow = {
  geography: string;
  assetCount: number;
  maxSeverity: RiskSeverity;
};

/** One portfolio row: primary action + full merged list for the asset */
export type RiskOverviewActionRow = {
  assetId: string;
  assetName: string;
  severity: RiskSeverity;
  geography: string;
  primary: MergedActionItem;
  mergedActionItems: MergedActionItem[];
};

/**
 * Portfolio-wide snapshot using the same TanStack keys as `useAssetRiskContext`.
 */
export function useRiskOverview() {
  const queryClient = useQueryClient();
  const enabled = isFoundryConfigured();

  const assetIds = useMemo(() => ASSETS.map((a) => a.id), []);

  const alertQueries = useQueries({
    queries: assetIds.map((id) => ({
      queryKey: assetRiskQueryKeys.alerts(id),
      queryFn: async () => {
        const row = await queryClient.ensureQueryData({
          queryKey: assetRiskQueryKeys.asset(id),
          queryFn: () => loadAssetFoundation(id),
        });
        if (row.kind !== "foundry") {
          return { kind: row.kind as string, alerts: [], asset: null };
        }
        const alerts = await loadAlertsForAsset(row.asset);
        return { kind: "foundry" as const, alerts, asset: row.asset };
      },
      staleTime: STALE_ONTOLOGY_MS,
      enabled,
    })),
  });

  const recQueries = useQueries({
    queries: assetIds.map((id) => ({
      queryKey: assetRiskQueryKeys.recommendations(id),
      queryFn: async () => {
        const alerts = await queryClient.ensureQueryData({
          queryKey: assetRiskQueryKeys.alerts(id),
          queryFn: async () => {
            const row = await queryClient.ensureQueryData({
              queryKey: assetRiskQueryKeys.asset(id),
              queryFn: () => loadAssetFoundation(id),
            });
            if (row.kind !== "foundry") return [];
            return loadAlertsForAsset(row.asset);
          },
        });
        return loadRecommendationsForAlerts(alerts);
      },
      staleTime: STALE_ONTOLOGY_MS,
      enabled,
    })),
  });

  const suggestedQueries = useQueries({
    queries: assetIds.map((id) => ({
      queryKey: assetRiskQueryKeys.suggestedActions(id),
      queryFn: async () => {
        const row = await queryClient.ensureQueryData({
          queryKey: assetRiskQueryKeys.asset(id),
          queryFn: () => loadAssetFoundation(id),
        });
        if (row.kind !== "foundry" || !row.asset) return null;
        return executeSuggestedActions(row.asset);
      },
      staleTime: STALE_AIP_MS,
      enabled,
    })),
  });

  const loading =
    enabled &&
    (alertQueries.some((q) => q.isPending) ||
      recQueries.some((q) => q.isPending) ||
      suggestedQueries.some((q) => q.isPending));

  const topRiskyAssets = useMemo((): RiskOverviewAssetRow[] => {
    const rows: RiskOverviewAssetRow[] = [];
    for (let i = 0; i < assetIds.length; i++) {
      const id = assetIds[i];
      const mock = ASSETS.find((a) => a.id === id);
      if (!mock) continue;
      const aq = alertQueries[i]?.data;
      if (!aq || aq.kind !== "foundry" || !aq.asset) {
        rows.push({
          assetId: id,
          name: mock.name,
          severity: mock.severity,
          geography: mock.geography,
          topRisk: mock.topRisk,
        });
        continue;
      }
      let sev: RiskSeverity = "low";
      let topRisk = mock.topRisk;
      const alertRows = normalizeFoundryLinkedList<Alerts.OsdkInstance>(
        aq.alerts
      );
      for (const al of alertRows) {
        sev = maxSev(sev, mapSeverity(al.severity));
        if (al.headline) topRisk = al.headline;
      }
      rows.push({
        assetId: id,
        name: aq.asset.name ?? mock.name,
        severity: sev,
        geography: aq.asset.geography ?? mock.geography,
        topRisk,
      });
    }
    const rank: Record<RiskSeverity, number> = { high: 2, medium: 1, low: 0 };
    return [...rows].sort((a, b) => rank[b.severity] - rank[a.severity]).slice(0, 8);
  }, [assetIds, alertQueries]);

  const newestAlerts = useMemo((): RiskOverviewAlertRow[] => {
    const out: RiskOverviewAlertRow[] = [];
    for (let i = 0; i < assetIds.length; i++) {
      const id = assetIds[i];
      const mock = ASSETS.find((a) => a.id === id);
      const aq = alertQueries[i]?.data;
      if (!aq || aq.kind !== "foundry" || !aq.asset) continue;
      const name = aq.asset.name ?? mock?.name ?? id;
      const alertRows = normalizeFoundryLinkedList<Alerts.OsdkInstance>(
        aq.alerts
      );
      for (const al of alertRows) {
        out.push({
          id: al.alertId,
          assetId: id,
          assetName: name,
          dateLabel: fmtDate(al.createdAt),
          title: al.headline ?? al.alertType ?? "Alert",
          severity: mapSeverity(al.severity),
        });
      }
    }
    return out
      .sort((a, b) => b.dateLabel.localeCompare(a.dateLabel))
      .slice(0, 12);
  }, [assetIds, alertQueries]);

  const assetsRequiringAction = useMemo((): RiskOverviewActionRow[] => {
    if (!enabled) return [];
    const rows: RiskOverviewActionRow[] = [];
    const rank: Record<RiskSeverity, number> = { high: 2, medium: 1, low: 0 };
    for (let i = 0; i < assetIds.length; i++) {
      const id = assetIds[i];
      const mock = ASSETS.find((a) => a.id === id);
      if (!mock) continue;
      const aq = alertQueries[i]?.data;
      if (!aq || aq.kind !== "foundry" || !aq.asset) continue;
      const recs = recQueries[i]?.data ?? [];
      const aipRaw = suggestedQueries[i]?.data ?? undefined;
      const alertRows = normalizeFoundryLinkedList<Alerts.OsdkInstance>(aq.alerts);
      let sev: RiskSeverity = "low";
      for (const al of alertRows) {
        sev = maxSev(sev, mapSeverity(al.severity));
      }
      const name = aq.asset.name ?? mock.name;
      const merged = buildMergedActionItemsForAsset({
        assetId: id,
        assetName: name,
        recommendations: recs,
        aipRaw,
        alerts: alertRows,
      });
      if (merged.length === 0) continue;
      rows.push({
        assetId: id,
        assetName: name,
        severity: sev,
        geography: aq.asset.geography ?? mock.geography,
        primary: merged[0],
        mergedActionItems: merged,
      });
    }
    return [...rows]
      .sort((a, b) => rank[b.severity] - rank[a.severity])
      .slice(0, 8);
  }, [enabled, assetIds, alertQueries, recQueries, suggestedQueries]);

  const highRiskGeographies = useMemo((): RiskOverviewGeoRow[] => {
    const m = new Map<string, { count: number; max: RiskSeverity }>();
    const rank: Record<RiskSeverity, number> = { low: 0, medium: 1, high: 2 };
    for (let i = 0; i < assetIds.length; i++) {
      const id = assetIds[i];
      const mock = ASSETS.find((a) => a.id === id);
      const aq = alertQueries[i]?.data;
      const geo =
        aq && aq.kind === "foundry" && aq.asset
          ? aq.asset.geography ?? mock?.geography ?? "—"
          : mock?.geography ?? "—";
      let sev: RiskSeverity = mock?.severity ?? "low";
      if (aq && aq.kind === "foundry") {
        const alertRows = normalizeFoundryLinkedList<Alerts.OsdkInstance>(
          aq.alerts
        );
        for (const al of alertRows) {
          sev = maxSev(sev, mapSeverity(al.severity));
        }
      }
      const cur = m.get(geo) ?? { count: 0, max: "low" as RiskSeverity };
      cur.count += 1;
      if (rank[sev] > rank[cur.max]) cur.max = sev;
      m.set(geo, cur);
    }
    return Array.from(m.entries())
      .map(([geography, v]) => ({
        geography,
        assetCount: v.count,
        maxSeverity: v.max,
      }))
      .sort((a, b) => rank[b.maxSeverity] - rank[a.maxSeverity])
      .slice(0, 8);
  }, [assetIds, alertQueries]);

  return {
    enabled,
    loading,
    topRiskyAssets,
    newestAlerts,
    assetsRequiringAction,
    highRiskGeographies,
  };
}
