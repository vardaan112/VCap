"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Assets } from "@varnicap/sdk";
import type { RiskRadarPoint } from "@/lib/asset-detail";
import { getFoundryClient } from "@/lib/foundry/client";
import {
  buildRiskRadar,
  parseRiskRadarPayload,
  riskRadarPayloadToChart,
  type FoundryRiskRadarPayload,
} from "@/lib/foundry/buildRiskRadarQuery";
import {
  getRiskRadarCacheEntry,
  setRiskRadarCacheEntry,
} from "@/lib/foundry/response-cache";

export interface UseBuildRiskRadarResult {
  loading: boolean;
  error: string | null;
  chartData: RiskRadarPoint[];
  headline: string | null;
  evidence: string | null;
  usedFallback: boolean;
}

function serializePayload(p: FoundryRiskRadarPayload): string {
  return JSON.stringify(p);
}

function deserializePayload(json: string): FoundryRiskRadarPayload | null {
  try {
    return parseRiskRadarPayload(JSON.parse(json) as unknown);
  } catch {
    return null;
  }
}

/**
 * Calls published Logic `buildRiskRadar` for the current asset, with session cache by `assetId`.
 * Falls back to `fallbackRadar` when there is no asset, call fails, or payload is invalid.
 */
export function useBuildRiskRadar(
  asset: Assets.OsdkInstance | null,
  assetId: string,
  fallbackRadar: RiskRadarPoint[]
): UseBuildRiskRadarResult {
  const fallbackRef = useRef(fallbackRadar);
  fallbackRef.current = fallbackRadar;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<RiskRadarPoint[]>(fallbackRadar);
  const [headline, setHeadline] = useState<string | null>(null);
  const [evidence, setEvidence] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(true);

  useLayoutEffect(() => {
    const fb = fallbackRef.current;

    if (!asset) {
      setLoading(false);
      setError(null);
      setChartData(fb);
      setHeadline(null);
      setEvidence(null);
      setUsedFallback(true);
      return;
    }

    const cachedJson = getRiskRadarCacheEntry(assetId);
    if (cachedJson) {
      const parsed = deserializePayload(cachedJson);
      if (parsed) {
        setLoading(false);
        setError(null);
        setChartData(riskRadarPayloadToChart(parsed));
        setHeadline(parsed.headline || null);
        setEvidence(parsed.evidence || null);
        setUsedFallback(false);
        return;
      }
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setHeadline(null);
    setEvidence(null);
    setChartData(fb);
    setUsedFallback(true);

    const executeInput = { asset } as const;

    (async () => {
      try {
        const client = getFoundryClient();
        const raw = (await client(buildRiskRadar).executeFunction(
          executeInput
        )) as unknown;
        if (cancelled) return;

        const payload = parseRiskRadarPayload(raw);
        if (payload) {
          setChartData(riskRadarPayloadToChart(payload));
          setHeadline(payload.headline || null);
          setEvidence(payload.evidence || null);
          setUsedFallback(false);
          setError(null);
          setRiskRadarCacheEntry(assetId, serializePayload(payload));
        } else {
          setChartData(fallbackRef.current);
          setUsedFallback(true);
          setError("Risk radar response could not be parsed.");
        }
      } catch (e) {
        if (!cancelled) {
          const msg = e instanceof Error ? e.message : String(e);
          setError(msg);
          setChartData(fallbackRef.current);
          setUsedFallback(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [asset, assetId]);

  return {
    loading,
    error,
    chartData,
    headline,
    evidence,
    usedFallback,
  };
}
