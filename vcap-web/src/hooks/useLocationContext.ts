"use client";

import { useEffect, useMemo } from "react";
import type {
  LocationAlertBucket,
  LocationTopSignal,
  LocationContextInput,
  NormalizedLocationContext,
} from "@/lib/foundry/location-context";
import {
  normalizeLocationContext,
  deserializeLocationContext,
  serializeLocationContext,
} from "@/lib/foundry/location-context";
import {
  getLocationContextCacheEntry,
  setLocationContextCacheEntry,
} from "@/lib/foundry/response-cache";

/** Slice of asset detail needed to build location context (avoids circular imports). */
export type LocationContextDetailSlice = {
  loading: boolean;
  error: string | null;
  name: string;
  geography: string;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
  locationWeatherMax: number;
  locationClimateMax: number;
  locationGeoMax: number;
  locationTopAlertBucket: LocationAlertBucket;
  locationTopWeather: LocationTopSignal | null;
  locationTopClimate: LocationTopSignal | null;
  locationTopGeo: LocationTopSignal | null;
};

export interface UseLocationContextResult {
  loading: boolean;
  error: string | null;
  context: NormalizedLocationContext | null;
}

/**
 * Derives normalized location / map context from ontology-backed asset detail.
 * Session cache keyed by `assetId` with a fingerprint so scores stay in sync.
 */
export function useLocationContext(
  assetId: string,
  detail: LocationContextDetailSlice
): UseLocationContextResult {
  const cacheFingerprint = useMemo(
    () =>
      JSON.stringify({
        assetId,
        name: detail.name,
        geography: detail.geography,
        country: detail.country,
        latitude: detail.latitude,
        longitude: detail.longitude,
        locationWeatherMax: detail.locationWeatherMax,
        locationClimateMax: detail.locationClimateMax,
        locationGeoMax: detail.locationGeoMax,
        locationTopAlertBucket: detail.locationTopAlertBucket,
        locationTopWeather: detail.locationTopWeather,
        locationTopClimate: detail.locationTopClimate,
        locationTopGeo: detail.locationTopGeo,
      }),
    [
      assetId,
      detail.name,
      detail.geography,
      detail.country,
      detail.latitude,
      detail.longitude,
      detail.locationWeatherMax,
      detail.locationClimateMax,
      detail.locationGeoMax,
      detail.locationTopAlertBucket,
      detail.locationTopWeather,
      detail.locationTopClimate,
      detail.locationTopGeo,
    ]
  );

  const context = useMemo((): NormalizedLocationContext | null => {
    if (detail.loading || detail.error) {
      return null;
    }

    const cachedRaw = getLocationContextCacheEntry(assetId);
    if (cachedRaw) {
      const parsed = deserializeLocationContext(cachedRaw);
      if (
        parsed?.assetId === assetId &&
        parsed.cacheFingerprint === cacheFingerprint
      ) {
        return parsed;
      }
    }

    const hasNoLinkedSignals =
      detail.locationWeatherMax === 0 &&
      detail.locationClimateMax === 0 &&
      detail.locationGeoMax === 0;

    const input: LocationContextInput = {
      assetId,
      assetName: detail.name,
      geography: detail.geography,
      country: detail.country,
      latitude: detail.latitude,
      longitude: detail.longitude,
      weatherMax: detail.locationWeatherMax,
      climateMax: detail.locationClimateMax,
      geoMax: detail.locationGeoMax,
      topAlertBucket: detail.locationTopAlertBucket,
      topWeather: detail.locationTopWeather,
      topClimate: detail.locationTopClimate,
      topGeo: detail.locationTopGeo,
      hasNoLinkedSignals,
    };

    return normalizeLocationContext(input, cacheFingerprint);
  }, [
    assetId,
    cacheFingerprint,
    detail.loading,
    detail.error,
    detail.name,
    detail.geography,
    detail.country,
    detail.latitude,
    detail.longitude,
    detail.locationWeatherMax,
    detail.locationClimateMax,
    detail.locationGeoMax,
    detail.locationTopAlertBucket,
    detail.locationTopWeather,
    detail.locationTopClimate,
    detail.locationTopGeo,
  ]);

  useEffect(() => {
    if (!context) return;
    setLocationContextCacheEntry(assetId, serializeLocationContext(context));
  }, [assetId, context]);

  return {
    loading: detail.loading,
    error: detail.error,
    context,
  };
}
