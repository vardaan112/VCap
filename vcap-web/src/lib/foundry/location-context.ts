import type { RiskSeverity } from "@/lib/mock-data";

export type LocationTopSignal = {
  id: string;
  title: string;
  subtitle?: string;
};

export type LocationRiskLevel = "low" | "medium-low" | "medium-high" | "high";

/** Alert bucket for location score: none → 0, low → 25, medium → 55, high → 85 */
export type LocationAlertBucket = "none" | "low" | "medium" | "high";

export type LocationContextInput = {
  assetId: string;
  assetName: string;
  geography: string;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
  weatherMax: number;
  climateMax: number;
  geoMax: number;
  topAlertBucket: LocationAlertBucket;
  topWeather: LocationTopSignal | null;
  topClimate: LocationTopSignal | null;
  topGeo: LocationTopSignal | null;
  /** True when no linked weather/climate/geo rows */
  hasNoLinkedSignals: boolean;
};

export type NormalizedLocationContext = {
  assetId: string;
  assetName: string;
  geography: string;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
  locationRiskScore: number;
  locationRiskLevel: LocationRiskLevel;
  /** Primary stroke / marker accent (hex) */
  mapMarkerColor: string;
  /** Circle fill (hex) */
  haloFillColor: string;
  /** Circle stroke (hex) */
  haloStrokeColor: string;
  /** Approximate circle radius in meters for Leaflet */
  haloRadiusMeters: number;
  /** Enable pulse animation on halo (high risk) */
  haloPulse: boolean;
  topSignals: LocationTopSignal[];
  /** No linked weather / climate / geo ontology rows */
  hasNoLinkedSignals: boolean;
  /** Short label for tooltip (linked alert tier) */
  topAlertLabel: string;
  /** Highest-scoring linked signal line for tooltip */
  primaryLinkedSignalSummary: string;
  /** 2–4 short lines for under-map summary */
  locationSummary: string[];
  /** Fingerprint of inputs — session cache invalidation */
  cacheFingerprint: string;
};

const LEVEL_LOW: LocationRiskLevel = "low";
const LEVEL_MED_LOW: LocationRiskLevel = "medium-low";
const LEVEL_MED_HIGH: LocationRiskLevel = "medium-high";
const LEVEL_HIGH: LocationRiskLevel = "high";

export function alertBucketFromTimeline(
  severities: RiskSeverity[]
): LocationAlertBucket {
  if (!severities.length) return "none";
  let rank = 0;
  for (const s of severities) {
    const r = s === "high" ? 3 : s === "medium" ? 2 : 1;
    if (r > rank) rank = r;
  }
  if (rank >= 3) return "high";
  if (rank === 2) return "medium";
  return "low";
}

export function alertContribution(bucket: LocationAlertBucket): number {
  switch (bucket) {
    case "none":
      return 0;
    case "low":
      return 25;
    case "medium":
      return 55;
    case "high":
      return 85;
    default:
      return 0;
  }
}

/**
 * locationRiskScore = max(weather max, climate max, geo max, alert contribution)
 */
export function computeLocationRiskScore(input: {
  weatherMax: number;
  climateMax: number;
  geoMax: number;
  topAlertBucket: LocationAlertBucket;
}): number {
  const w = Math.min(100, Math.max(0, input.weatherMax));
  const c = Math.min(100, Math.max(0, input.climateMax));
  const g = Math.min(100, Math.max(0, input.geoMax));
  const a = alertContribution(input.topAlertBucket);
  return Math.round(Math.max(w, c, g, a));
}

export function riskLevelFromScore(score: number): LocationRiskLevel {
  if (score <= 24) return LEVEL_LOW;
  if (score <= 54) return LEVEL_MED_LOW;
  if (score <= 74) return LEVEL_MED_HIGH;
  return LEVEL_HIGH;
}

/**
 * Cool institutional palette (teal / cyan / electric blue) — matches radar + app chrome.
 * Intensity scales with risk level; no warm “alert red” as default treatment.
 */
export function paletteForRiskLevel(level: LocationRiskLevel): {
  marker: string;
  haloFill: string;
  haloStroke: string;
} {
  switch (level) {
    case "low":
      return {
        marker: "#6ee7b7",
        haloFill: "#14532d",
        haloStroke: "#86efac",
      };
    case "medium-low":
      return {
        marker: "#2dd4bf",
        haloFill: "#115e59",
        haloStroke: "#5eead4",
      };
    case "medium-high":
      return {
        marker: "#0ea5e9",
        haloFill: "#0c4a6e",
        haloStroke: "#7dd3fc",
      };
    case "high":
    default:
      return {
        marker: "#06b6d4",
        haloFill: "#164e63",
        haloStroke: "#67e8f9",
      };
  }
}

/** Larger / stronger halo for higher scores */
export function haloRadiusMetersForScore(score: number): number {
  const s = Math.min(100, Math.max(0, score));
  return Math.round(380 + s * 14 + (s >= 75 ? 220 : 0));
}

export function buildTopSignalsList(input: LocationContextInput): LocationTopSignal[] {
  const out: LocationTopSignal[] = [];
  if (input.topWeather) out.push(input.topWeather);
  if (input.topClimate) out.push(input.topClimate);
  if (input.topGeo) out.push(input.topGeo);
  return out;
}

export function topAlertLabelFromBucket(bucket: LocationAlertBucket): string {
  if (bucket === "none") return "No linked alerts in this slice.";
  return `Linked alerts · highest tier: ${bucket}`;
}

export function computePrimaryLinkedSignalSummary(
  input: LocationContextInput
): string {
  const candidates: { score: number; label: string; sig: LocationTopSignal | null }[] =
    [
      { score: input.weatherMax, label: "Weather", sig: input.topWeather },
      { score: input.climateMax, label: "Climate", sig: input.topClimate },
      { score: input.geoMax, label: "Geopolitical", sig: input.topGeo },
    ];
  const present = candidates.filter((c) => c.sig && c.score > 0);
  if (!present.length) {
    const anySig = candidates.find((c) => c.sig);
    if (anySig?.sig) {
      return `${anySig.label}: ${anySig.sig.title}`;
    }
    return "No linked location signals in ontology.";
  }
  present.sort((a, b) => b.score - a.score);
  const top = present[0];
  const s = top.sig!;
  return `${top.label}: ${s.title}${s.subtitle ? ` · ${s.subtitle}` : ""}`;
}

export function buildLocationSummary(ctx: NormalizedLocationContext): string[] {
  const lines: string[] = [];
  const { locationRiskScore, geography, hasNoLinkedSignals } = ctx;

  if (ctx.latitude == null || ctx.longitude == null) {
    lines.push(
      "No location coordinates available for this asset — enable lat/long in Foundry to plot the book on the map."
    );
    if (geography && geography !== "—") {
      lines.push(`Recorded geography: ${geography}${ctx.country ? ` · ${ctx.country}` : ""}.`);
    }
    return lines.slice(0, 4);
  }

  lines.push(
    `Location risk index ${locationRiskScore}/100 (${ctx.locationRiskLevel.replace("-", " ")}).`
  );

  if (geography && geography !== "—") {
    lines.push(`Jurisdiction: ${geography}${ctx.country ? ` · ${ctx.country}` : ""}.`);
  }

  if (hasNoLinkedSignals) {
    lines.push(
      "No linked location-specific signals — halo reflects linked alert severity or a low baseline."
    );
  } else if (ctx.topSignals[0]) {
    lines.push(`Primary signal: ${ctx.topSignals[0].title}.`);
  }

  return lines.slice(0, 4);
}

/** Normalize raw inputs into map + UI contract (pure). */
export function normalizeLocationContext(
  input: LocationContextInput,
  cacheFingerprint: string
): NormalizedLocationContext {
  const locationRiskScore = computeLocationRiskScore({
    weatherMax: input.weatherMax,
    climateMax: input.climateMax,
    geoMax: input.geoMax,
    topAlertBucket: input.topAlertBucket,
  });
  const locationRiskLevel = riskLevelFromScore(locationRiskScore);
  const { marker, haloFill, haloStroke } = paletteForRiskLevel(locationRiskLevel);
  const haloRadiusMeters = haloRadiusMetersForScore(locationRiskScore);
  const haloPulse = locationRiskLevel === "high";

  const topSignals = buildTopSignalsList(input);
  const topAlertLabel = topAlertLabelFromBucket(input.topAlertBucket);
  const primaryLinkedSignalSummary = computePrimaryLinkedSignalSummary(input);

  const base: NormalizedLocationContext = {
    assetId: input.assetId,
    assetName: input.assetName,
    geography: input.geography,
    country: input.country,
    latitude: input.latitude,
    longitude: input.longitude,
    locationRiskScore,
    locationRiskLevel,
    mapMarkerColor: marker,
    haloFillColor: haloFill,
    haloStrokeColor: haloStroke,
    haloRadiusMeters,
    haloPulse,
    topSignals,
    hasNoLinkedSignals: input.hasNoLinkedSignals,
    topAlertLabel,
    primaryLinkedSignalSummary,
    cacheFingerprint,
    locationSummary: [],
  };

  base.locationSummary = buildLocationSummary(base);
  return base;
}

export type SerializedLocationContext = NormalizedLocationContext;

export function serializeLocationContext(ctx: NormalizedLocationContext): string {
  return JSON.stringify(ctx);
}

export function deserializeLocationContext(json: string): NormalizedLocationContext | null {
  try {
    const v = JSON.parse(json) as NormalizedLocationContext;
    if (
      v &&
      typeof v.assetId === "string" &&
      typeof v.locationRiskScore === "number" &&
      typeof (v as NormalizedLocationContext).cacheFingerprint === "string"
    ) {
      return v as NormalizedLocationContext;
    }
    return null;
  } catch {
    return null;
  }
}
