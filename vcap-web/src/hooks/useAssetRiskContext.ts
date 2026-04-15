"use client";

import { useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Assets } from "@varnicap/sdk";
import { Portfolio } from "@varnicap/sdk";
import type { Alerts } from "@varnicap/sdk";
import type { Recommendations } from "@varnicap/sdk";
import type { RiskRadarPoint } from "@/lib/asset-detail";
import { getAssetDetail } from "@/lib/asset-detail";
import { ASSETS } from "@/lib/mock-data";
import {
  assetRiskQueryKeys,
  STALE_AIP_MS,
  STALE_ONTOLOGY_MS,
} from "@/lib/foundry/queries";
import {
  type AssetFoundationRow,
  type AssetRiskRadarBundle,
  type MergedActionItem,
  type NormalizedSuggestedAction,
  type OntologyDetailSlice,
  buildMergedActionItemsForAsset,
  computeOntologyDetailSlice,
  loadAssetFoundation,
  loadAlertsForAsset,
  loadClimateForAsset,
  loadGeoForAsset,
  loadRecommendationsForAlerts,
  loadWeatherForAsset,
  mergedActionItemToNormalized,
  mockDetailSlice,
  executeAiSummary,
  executeRiskRadar,
  executeSuggestedActions,
} from "@/lib/foundry/risk-context";
import {
  normalizeLocationContext,
  type NormalizedLocationContext,
} from "@/lib/foundry/location-context";

export type AssetRiskContextErrors = Partial<{
  aiSummary: string;
  riskRadar: string;
  suggestedActions: string;
}>;

export interface AssetRiskContextValue {
  asset: Assets.OsdkInstance | null;
  portfolio: Portfolio.OsdkInstance | null;
  keyRisk: string;
  radar: RiskRadarPoint[];
  radarMeta: {
    headline: string | null;
    evidence: string | null;
    usedFallback: boolean;
  };
  locationContext: NormalizedLocationContext | null;
  alerts: Alerts.OsdkInstance[];
  recommendations: Recommendations.OsdkInstance[];
  /** Open recommendations, generated actions, or derived attention — single model */
  mergedActionItems: MergedActionItem[];
  requiresAction: boolean;
  suggestedActions: NormalizedSuggestedAction[];
  aiSummary: string | null;
  ontology: OntologyDetailSlice | null;
  isMockFallback: boolean;
  mockNarrative: string | null;
  loading: boolean;
  error: string | null;
  partialErrors: AssetRiskContextErrors;
  /** Granular AIP pending flags for UI spinners */
  aipLoading: {
    aiSummary: boolean;
    riskRadar: boolean;
    suggestedActions: boolean;
  };
  refetch: () => void;
}

function isFoundryFoundation(
  row: AssetFoundationRow | undefined
): row is Extract<AssetFoundationRow, { kind: "foundry" }> {
  return row?.kind === "foundry";
}

/**
 * Shared Foundry-backed risk context for an asset: ontology slices, caches by `assetId`,
 * and AIP outputs with graceful degradation.
 */
export function useAssetRiskContext(assetId: string): AssetRiskContextValue {
  const queryClient = useQueryClient();

  const foundation = useQuery({
    queryKey: assetRiskQueryKeys.asset(assetId),
    queryFn: () => loadAssetFoundation(assetId),
    staleTime: STALE_ONTOLOGY_MS,
    retry: 1,
  });

  const row = foundation.data;
  const foundryAsset = isFoundryFoundation(row) ? row.asset : null;
  const foundryPortfolio = isFoundryFoundation(row) ? row.portfolio : null;

  const alertsEnabled =
    foundation.isSuccess && isFoundryFoundation(row) && !!foundryAsset;
  const alertsQuery = useQuery({
    queryKey: assetRiskQueryKeys.alerts(assetId),
    queryFn: () => loadAlertsForAsset(foundryAsset!),
    enabled: alertsEnabled,
    staleTime: STALE_ONTOLOGY_MS,
  });

  const alerts = useMemo(
    () => alertsQuery.data ?? [],
    [alertsQuery.data]
  );

  const linkEnabled =
    foundation.isSuccess && isFoundryFoundation(row) && !!foundryAsset;
  const weatherQuery = useQuery({
    queryKey: assetRiskQueryKeys.weather(assetId),
    queryFn: () => loadWeatherForAsset(foundryAsset!),
    enabled: linkEnabled,
    staleTime: STALE_ONTOLOGY_MS,
  });
  const climateQuery = useQuery({
    queryKey: assetRiskQueryKeys.climate(assetId),
    queryFn: () => loadClimateForAsset(foundryAsset!),
    enabled: linkEnabled,
    staleTime: STALE_ONTOLOGY_MS,
  });
  const geoQuery = useQuery({
    queryKey: assetRiskQueryKeys.geo(assetId),
    queryFn: () => loadGeoForAsset(foundryAsset!),
    enabled: linkEnabled,
    staleTime: STALE_ONTOLOGY_MS,
  });

  const recsEnabled =
    alertsQuery.isSuccess && linkEnabled && !!foundryAsset;
  const recommendationsQuery = useQuery({
    queryKey: assetRiskQueryKeys.recommendations(assetId),
    queryFn: () => loadRecommendationsForAlerts(alerts),
    enabled: recsEnabled,
    staleTime: STALE_ONTOLOGY_MS,
  });

  const recommendations = useMemo(
    () => recommendationsQuery.data ?? [],
    [recommendationsQuery.data]
  );
  const weather = useMemo(
    () => weatherQuery.data ?? [],
    [weatherQuery.data]
  );
  const climate = useMemo(
    () => climateQuery.data ?? [],
    [climateQuery.data]
  );
  const geo = useMemo(() => geoQuery.data ?? [], [geoQuery.data]);

  const ontologySlice: OntologyDetailSlice | null = useMemo(() => {
    if (!foundation.isSuccess || !row) return null;
    if (row.kind === "foundry" && foundryAsset) {
      return computeOntologyDetailSlice(
        assetId,
        foundryAsset,
        foundryPortfolio,
        alerts,
        weather,
        climate,
        geo,
        recommendations
      );
    }
    if (row.kind === "mock") {
      return mockDetailSlice(assetId);
    }
    return null;
  }, [
    foundation.isSuccess,
    row,
    assetId,
    foundryAsset,
    foundryPortfolio,
    alerts,
    weather,
    climate,
    geo,
    recommendations,
  ]);

  const aipEnabled =
    foundation.isSuccess && row?.kind === "foundry" && !!foundryAsset;

  const aiQuery = useQuery({
    queryKey: assetRiskQueryKeys.aiSummary(assetId),
    queryFn: () => executeAiSummary(foundryAsset!),
    enabled: aipEnabled,
    staleTime: STALE_AIP_MS,
    retry: 1,
  });

  const radarQuery = useQuery({
    queryKey: assetRiskQueryKeys.riskRadar(assetId),
    queryFn: () => executeRiskRadar(foundryAsset!),
    enabled: aipEnabled,
    staleTime: STALE_AIP_MS,
    retry: 1,
  });

  const suggestedQuery = useQuery({
    queryKey: assetRiskQueryKeys.suggestedActions(assetId),
    queryFn: () => executeSuggestedActions(foundryAsset!),
    enabled: aipEnabled,
    staleTime: STALE_AIP_MS,
    retry: 1,
  });

  const partialErrors: AssetRiskContextErrors = useMemo(() => {
    const out: AssetRiskContextErrors = {};
    if (aiQuery.error) {
      out.aiSummary =
        aiQuery.error instanceof Error
          ? aiQuery.error.message
          : String(aiQuery.error);
    }
    if (radarQuery.error) {
      out.riskRadar =
        radarQuery.error instanceof Error
          ? radarQuery.error.message
          : String(radarQuery.error);
    }
    if (suggestedQuery.error) {
      out.suggestedActions =
        suggestedQuery.error instanceof Error
          ? suggestedQuery.error.message
          : String(suggestedQuery.error);
    }
    return out;
  }, [aiQuery.error, radarQuery.error, suggestedQuery.error]);

  const aiSummary =
    !aipEnabled ? null : aiQuery.data === undefined ? null : aiQuery.data;

  const radarBundle = radarQuery.data as AssetRiskRadarBundle | undefined;
  const suggestedRaw = suggestedQuery.data;

  const { radar, radarMeta } = useMemo(() => {
    const fallback = ontologySlice?.radarFallback ?? [];
    if (!aipEnabled) {
      return {
        radar: fallback,
        radarMeta: {
          headline: null as string | null,
          evidence: null as string | null,
          usedFallback: true,
        },
      };
    }
    if (radarBundle?.rawPayload && radarBundle.chartData.length > 0) {
      return {
        radar: radarBundle.chartData,
        radarMeta: {
          headline: radarBundle.headline,
          evidence: radarBundle.evidence,
          usedFallback: false,
        },
      };
    }
    return {
      radar: fallback,
      radarMeta: {
        headline: radarBundle?.headline ?? null,
        evidence: radarBundle?.evidence ?? null,
        usedFallback: true,
      },
    };
  }, [aipEnabled, radarBundle, ontologySlice?.radarFallback]);

  const mergedActionItems = useMemo((): MergedActionItem[] => {
    if (!ontologySlice) return [];
    if (row?.kind === "mock") {
      return ontologySlice.recommendationsVm.map((r) => ({
        id: r.id,
        assetId,
        assetName: ontologySlice.name,
        title: r.title,
        actionText: r.actionText,
        priority: r.priority ?? "—",
        rationale: "",
        sourceType: "mock",
        status: "illustrative",
        origin: "generated",
      }));
    }
    if (row?.kind !== "foundry" || !foundryAsset) {
      return [];
    }
    return buildMergedActionItemsForAsset({
      assetId,
      assetName: ontologySlice.name,
      recommendations,
      aipRaw: suggestedRaw,
      alerts,
    });
  }, [
    ontologySlice,
    row,
    foundryAsset,
    assetId,
    recommendations,
    suggestedRaw,
    alerts,
  ]);

  const requiresAction = mergedActionItems.length > 0;

  const suggestedActions = useMemo(
    (): NormalizedSuggestedAction[] =>
      mergedActionItems.map(mergedActionItemToNormalized),
    [mergedActionItems]
  );

  const locationContext = useMemo((): NormalizedLocationContext | null => {
    if (!ontologySlice || foundation.isLoading) return null;
    if (row?.kind === "error" || row?.kind === "unconfigured") return null;

    const hasNoLinkedSignals =
      ontologySlice.locationWeatherMax === 0 &&
      ontologySlice.locationClimateMax === 0 &&
      ontologySlice.locationGeoMax === 0;

    const cacheFingerprint = JSON.stringify({
      assetId,
      name: ontologySlice.name,
      geography: ontologySlice.geography,
      country: ontologySlice.country,
      latitude: ontologySlice.latitude,
      longitude: ontologySlice.longitude,
      locationWeatherMax: ontologySlice.locationWeatherMax,
      locationClimateMax: ontologySlice.locationClimateMax,
      locationGeoMax: ontologySlice.locationGeoMax,
      locationTopAlertBucket: ontologySlice.locationTopAlertBucket,
      locationTopWeather: ontologySlice.locationTopWeather,
      locationTopClimate: ontologySlice.locationTopClimate,
      locationTopGeo: ontologySlice.locationTopGeo,
    });

    return normalizeLocationContext(
      {
        assetId,
        assetName: ontologySlice.name,
        geography: ontologySlice.geography,
        country: ontologySlice.country,
        latitude: ontologySlice.latitude,
        longitude: ontologySlice.longitude,
        weatherMax: ontologySlice.locationWeatherMax,
        climateMax: ontologySlice.locationClimateMax,
        geoMax: ontologySlice.locationGeoMax,
        topAlertBucket: ontologySlice.locationTopAlertBucket,
        topWeather: ontologySlice.locationTopWeather,
        topClimate: ontologySlice.locationTopClimate,
        topGeo: ontologySlice.locationTopGeo,
        hasNoLinkedSignals,
      },
      cacheFingerprint
    );
  }, [ontologySlice, foundation.isLoading, row, assetId]);

  const aipLoading = useMemo(
    () => ({
      aiSummary: !!aipEnabled && aiQuery.isPending,
      riskRadar: !!aipEnabled && radarQuery.isPending,
      suggestedActions: !!aipEnabled && suggestedQuery.isPending,
    }),
    [aipEnabled, aiQuery.isPending, radarQuery.isPending, suggestedQuery.isPending]
  );

  /**
   * Full-page / shell loading: only on the *first* foundation fetch for this key.
   * Use `isLoading` (not `isPending`): with cached data, `isPending` is false while
   * background refetch runs — `isPending` alone made revisits look stuck on "Loading asset…".
   * Linked ontology slices and AIP still load in the background.
   */
  const loading = foundation.isLoading;

  const error = useMemo((): string | null => {
    if (row?.kind === "error") return row.message;
    if (row?.kind === "unconfigured") return row.message;
    if (foundation.error) {
      return foundation.error instanceof Error
        ? foundation.error.message
        : String(foundation.error);
    }
    return null;
  }, [row, foundation.error]);

  const mockNarrative = useMemo(() => {
    if (row?.kind !== "mock") return null;
    const mr = ASSETS.find((a) => a.id === assetId);
    if (!mr) return null;
    return getAssetDetail(mr).aiExplanation;
  }, [row, assetId]);

  const refetch = () => {
    void queryClient.invalidateQueries({
      queryKey: ["asset", assetId],
    });
  };

  return {
    asset: foundryAsset,
    portfolio: foundryPortfolio,
    keyRisk: ontologySlice?.topRisk ?? "—",
    radar,
    radarMeta,
    locationContext,
    alerts,
    recommendations,
    mergedActionItems,
    requiresAction,
    suggestedActions,
    aiSummary,
    ontology: ontologySlice,
    isMockFallback: row?.kind === "mock",
    mockNarrative,
    loading,
    error,
    partialErrors,
    aipLoading,
    refetch,
  };
}
