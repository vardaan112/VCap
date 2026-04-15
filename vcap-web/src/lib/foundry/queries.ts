/**
 * TanStack Query keys and stale times for Foundry-backed asset risk data.
 * Uses `@varnicap/sdk` 0.6.0 (see vcap-web/package.json).
 */

/** Ontology-linked object slices — refresh occasionally; background refresh OK */
export const STALE_ONTOLOGY_MS = 3 * 60 * 1000;

/** AIP / Logic function outputs — shorter freshness */
export const STALE_AIP_MS = 45 * 1000;

export const assetRiskQueryKeys = {
  /** Coordinator / documentation root; sub-keys share prefix `["asset", assetId]` for invalidation */
  riskContextRoot: (assetId: string) => ["asset-risk-context", assetId] as const,
  asset: (assetId: string) => ["asset", assetId] as const,
  alerts: (assetId: string) => ["asset", assetId, "alerts"] as const,
  recommendations: (assetId: string) => ["asset", assetId, "recommendations"] as const,
  weather: (assetId: string) => ["asset", assetId, "weather"] as const,
  climate: (assetId: string) => ["asset", assetId, "climate"] as const,
  geo: (assetId: string) => ["asset", assetId, "geo"] as const,
  aiSummary: (assetId: string) => ["asset", assetId, "ai-summary"] as const,
  riskRadar: (assetId: string) => ["asset", assetId, "risk-radar"] as const,
  suggestedActions: (assetId: string) => ["asset", assetId, "suggested-actions"] as const,
} as const;
