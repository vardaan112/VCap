"use client";

import { useMemo } from "react";
import type { RiskRadarPoint, AssetTimelineItem } from "@/lib/asset-detail";
import type { RiskSeverity } from "@/lib/mock-data";
import type { NormalizedLocationContext } from "@/lib/foundry/location-context";
import { useAssetRiskContext } from "@/hooks/useAssetRiskContext";
import type {
  FoundryRecommendationVM,
  FoundrySignalRow,
  MergedActionItem,
  NormalizedSuggestedAction,
} from "@/lib/foundry/risk-context";

export type { FoundryRecommendationVM, FoundrySignalRow };

export interface UseAssetDetailState {
  loading: boolean;
  error: string | null;
  foundryAsset: import("@varnicap/sdk").Assets.OsdkInstance | null;
  isMockFallback: boolean;
  mockNarrative: string | null;
  name: string;
  assetType: string;
  valueUsd: number;
  pctOfBook: number | null;
  liquidityLabel: string;
  geography: string;
  sector: string;
  ownership: string;
  topRisk: string;
  severity: RiskSeverity;
  radar: RiskRadarPoint[];
  locationNote: string | null;
  alertsTimeline: AssetTimelineItem[];
  recommendations: FoundryRecommendationVM[];
  mergedActionItems: MergedActionItem[];
  requiresAction: boolean;
  /** Ontology + `buildSuggestedActions` merged for the Suggested actions card */
  suggestedActions: NormalizedSuggestedAction[];
  weatherSignals: FoundrySignalRow[];
  climateRisks: FoundrySignalRow[];
  geoSignals: FoundrySignalRow[];
  latitude: number | null;
  longitude: number | null;
  country: string | null;
  locationWeatherMax: number;
  locationClimateMax: number;
  locationGeoMax: number;
  locationTopAlertBucket: import("@/lib/foundry/location-context").LocationAlertBucket;
  locationTopWeather: import("@/lib/foundry/location-context").LocationTopSignal | null;
  locationTopClimate: import("@/lib/foundry/location-context").LocationTopSignal | null;
  locationTopGeo: import("@/lib/foundry/location-context").LocationTopSignal | null;
  /** AI summary from `assetRiskSumary` (shared TanStack cache) */
  aiSummary: string | null;
  aiSummaryLoading: boolean;
  aiSummaryError: string | null;
  /** Risk radar from `buildRiskRadar` with ontology fallback scores */
  riskRadarChart: RiskRadarPoint[];
  riskRadarHeadline: string | null;
  riskRadarEvidence: string | null;
  riskRadarLoading: boolean;
  riskRadarError: string | null;
  riskRadarUsedFallback: boolean;
  /** Normalized map context (shared with `useAssetRiskContext`) */
  locationContext: NormalizedLocationContext | null;
  refetch: () => void;
}

const emptyDetail: Omit<UseAssetDetailState, "refetch"> = {
  loading: true,
  error: null,
  foundryAsset: null,
  isMockFallback: false,
  mockNarrative: null,
  name: "",
  assetType: "",
  valueUsd: 0,
  pctOfBook: null,
  liquidityLabel: "—",
  geography: "—",
  sector: "—",
  ownership: "—",
  topRisk: "—",
  severity: "low",
  radar: [],
  locationNote: null,
  alertsTimeline: [],
  recommendations: [],
  mergedActionItems: [],
  requiresAction: false,
  suggestedActions: [],
  weatherSignals: [],
  climateRisks: [],
  geoSignals: [],
  latitude: null,
  longitude: null,
  country: null,
  locationWeatherMax: 0,
  locationClimateMax: 0,
  locationGeoMax: 0,
  locationTopAlertBucket: "none",
  locationTopWeather: null,
  locationTopClimate: null,
  locationTopGeo: null,
  aiSummary: null,
  aiSummaryLoading: false,
  aiSummaryError: null,
  riskRadarChart: [],
  riskRadarHeadline: null,
  riskRadarEvidence: null,
  riskRadarLoading: false,
  riskRadarError: null,
  riskRadarUsedFallback: true,
  locationContext: null,
};

/**
 * Asset detail for the UI — backed by shared `useAssetRiskContext` (TanStack Query + Foundry).
 */
export function useAssetDetail(assetId: string): UseAssetDetailState {
  const ctx = useAssetRiskContext(assetId);

  return useMemo((): UseAssetDetailState => {
    const o = ctx.ontology;

    if (!o && ctx.loading) {
      return {
        ...emptyDetail,
        loading: true,
        refetch: ctx.refetch,
      };
    }

    if (!o) {
      return {
        ...emptyDetail,
        loading: ctx.loading,
        error: ctx.error,
        refetch: ctx.refetch,
        aiSummaryError: ctx.partialErrors.aiSummary ?? null,
        riskRadarError: ctx.partialErrors.riskRadar ?? null,
      };
    }

    return {
      // Ontology is ready: do not tie the main layout to AIP / link-query pending.
      loading: false,
      error: ctx.error,
      foundryAsset: ctx.asset,
      isMockFallback: ctx.isMockFallback,
      mockNarrative: ctx.mockNarrative,
      name: o.name,
      assetType: o.assetType,
      valueUsd: o.valueUsd,
      pctOfBook: o.pctOfBook,
      liquidityLabel: o.liquidityLabel,
      geography: o.geography,
      sector: o.sector,
      ownership: o.ownership,
      topRisk: o.topRisk,
      severity: o.severity,
      radar: ctx.radar,
      locationNote: o.locationNote,
      alertsTimeline: o.alertsTimeline,
      recommendations: o.recommendationsVm,
      mergedActionItems: ctx.mergedActionItems,
      requiresAction: ctx.requiresAction,
      suggestedActions: ctx.suggestedActions,
      weatherSignals: o.weatherSignals,
      climateRisks: o.climateRisks,
      geoSignals: o.geoSignals,
      latitude: o.latitude,
      longitude: o.longitude,
      country: o.country,
      locationWeatherMax: o.locationWeatherMax,
      locationClimateMax: o.locationClimateMax,
      locationGeoMax: o.locationGeoMax,
      locationTopAlertBucket: o.locationTopAlertBucket,
      locationTopWeather: o.locationTopWeather,
      locationTopClimate: o.locationTopClimate,
      locationTopGeo: o.locationTopGeo,
      aiSummary: ctx.aiSummary,
      aiSummaryLoading: ctx.aipLoading.aiSummary,
      aiSummaryError: ctx.partialErrors.aiSummary ?? null,
      riskRadarChart: ctx.radar,
      riskRadarHeadline: ctx.radarMeta.headline,
      riskRadarEvidence: ctx.radarMeta.evidence,
      riskRadarLoading: ctx.aipLoading.riskRadar,
      riskRadarError: ctx.partialErrors.riskRadar ?? null,
      riskRadarUsedFallback: ctx.radarMeta.usedFallback,
      locationContext: ctx.locationContext,
      refetch: ctx.refetch,
    };
  }, [ctx]);
}
