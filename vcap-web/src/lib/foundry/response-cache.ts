"use client";

const DEFAULT_TTL_MS = 5 * 60 * 1000;
const MAX_ENTRIES_PER_STORE = 48;

type CacheRecord<T> = { value: T; expiresAt: number };

const assetDetailById = new Map<string, CacheRecord<unknown>>();
const riskSummaryByKey = new Map<string, CacheRecord<string>>();
const riskRadarByKey = new Map<string, CacheRecord<string>>();
const locationContextByKey = new Map<string, CacheRecord<string>>();

function touchLimit<K, V>(map: Map<K, V>, max: number): void {
  while (map.size >= max) {
    const first = map.keys().next().value;
    if (first === undefined) break;
    map.delete(first);
  }
}

/** @internal exported for typed getters in hooks */
export function setAssetDetailCacheEntry(
  assetId: string,
  value: unknown,
  ttlMs = DEFAULT_TTL_MS
): void {
  touchLimit(assetDetailById, MAX_ENTRIES_PER_STORE);
  assetDetailById.set(assetId, {
    value,
    expiresAt: Date.now() + ttlMs,
  });
}

export function getAssetDetailCacheEntry<T>(assetId: string): T | null {
  const row = assetDetailById.get(assetId);
  if (!row || row.expiresAt <= Date.now()) {
    if (row) assetDetailById.delete(assetId);
    return null;
  }
  return row.value as T;
}

export function invalidateAssetDetailCache(assetId: string): void {
  assetDetailById.delete(assetId);
}

export function setRiskSummaryCacheEntry(
  key: string,
  summary: string,
  ttlMs = DEFAULT_TTL_MS
): void {
  touchLimit(riskSummaryByKey, MAX_ENTRIES_PER_STORE);
  riskSummaryByKey.set(key, {
    value: summary,
    expiresAt: Date.now() + ttlMs,
  });
}

export function getRiskSummaryCacheEntry(key: string): string | null {
  const row = riskSummaryByKey.get(key);
  if (!row || row.expiresAt <= Date.now()) {
    if (row) riskSummaryByKey.delete(key);
    return null;
  }
  return row.value;
}

export function invalidateRiskSummaryCache(key: string): void {
  riskSummaryByKey.delete(key);
}

const riskRadarCacheKey = (assetId: string) => `risk-radar:${assetId}`;

export function setRiskRadarCacheEntry(
  assetId: string,
  json: string,
  ttlMs = DEFAULT_TTL_MS
): void {
  touchLimit(riskRadarByKey, MAX_ENTRIES_PER_STORE);
  riskRadarByKey.set(riskRadarCacheKey(assetId), {
    value: json,
    expiresAt: Date.now() + ttlMs,
  });
}

export function getRiskRadarCacheEntry(assetId: string): string | null {
  const row = riskRadarByKey.get(riskRadarCacheKey(assetId));
  if (!row || row.expiresAt <= Date.now()) {
    if (row) riskRadarByKey.delete(riskRadarCacheKey(assetId));
    return null;
  }
  return row.value;
}

export function invalidateRiskRadarCache(assetId: string): void {
  riskRadarByKey.delete(riskRadarCacheKey(assetId));
}

const locationContextCacheKey = (assetId: string) =>
  `location-context:v4:${assetId}`;

export function setLocationContextCacheEntry(
  assetId: string,
  json: string,
  ttlMs = DEFAULT_TTL_MS
): void {
  touchLimit(locationContextByKey, MAX_ENTRIES_PER_STORE);
  locationContextByKey.set(locationContextCacheKey(assetId), {
    value: json,
    expiresAt: Date.now() + ttlMs,
  });
}

export function getLocationContextCacheEntry(assetId: string): string | null {
  const row = locationContextByKey.get(locationContextCacheKey(assetId));
  if (!row || row.expiresAt <= Date.now()) {
    if (row) locationContextByKey.delete(locationContextCacheKey(assetId));
    return null;
  }
  return row.value;
}

export function invalidateLocationContextCache(assetId: string): void {
  locationContextByKey.delete(locationContextCacheKey(assetId));
}

/** Call after sign-out / client reset so another user never sees cached rows. */
export function clearFoundryResponseCaches(): void {
  assetDetailById.clear();
  riskSummaryByKey.clear();
  riskRadarByKey.clear();
  locationContextByKey.clear();
}
