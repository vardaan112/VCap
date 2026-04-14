"use client";

import { useLayoutEffect, useState } from "react";
import { assetRiskSumary } from "@varnicap/sdk";
import type { Assets } from "@varnicap/sdk";
import { getFoundryClient } from "@/lib/foundry/client";
import {
  getRiskSummaryCacheEntry,
  setRiskSummaryCacheEntry,
} from "@/lib/foundry/response-cache";

export interface UseAssetRiskSummaryResult {
  loading: boolean;
  error: string | null;
  summary: string | null;
}

const riskSummaryCacheKey = (assetId: string) => `risk-summary:${assetId}`;

/**
 * Calls the published ontology query `assetRiskSumary` (Logic-backed) for the given asset instance.
 * @param cacheKey Route / primary `assetId` string (e.g. AST-001) for session cache; must match detail page.
 */
export function useAssetRiskSummary(
  asset: Assets.OsdkInstance | null,
  cacheKey: string
): UseAssetRiskSummaryResult {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);

  useLayoutEffect(() => {
    if (!asset) {
      setSummary(null);
      setError(null);
      setLoading(false);
      return;
    }

    const key = riskSummaryCacheKey(cacheKey);
    const cached = getRiskSummaryCacheEntry(key);
    if (cached) {
      setSummary(cached);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setSummary(null);

    (async () => {
      try {
        const client = getFoundryClient();
        const q = client(assetRiskSumary);
        const text = await q.executeFunction({ asset });
        if (!cancelled) {
          const value = text ?? null;
          setSummary(value);
          if (value) {
            setRiskSummaryCacheEntry(key, value);
          }
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : String(e));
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
  }, [asset, cacheKey]);

  return { loading, error, summary };
}
