import type { RiskOverviewAssetRow, RiskOverviewGeoRow } from "@/hooks/useRiskOverview";
import type { RiskSeverity } from "@/lib/mock-data";

/** Normalized hotspot for the geographic risk surface (map + tooltips). */
export type GeographicHotspot = {
  id: string;
  /** Short label for chips / map */
  label: string;
  latitude: number;
  longitude: number;
  /** Derived from portfolio alert severity aggregation */
  intensity: HeatIntensity;
  category: "weather" | "climate" | "geopolitical" | "composite";
  summary: string;
  assetCount: number;
};

export type HeatIntensity = "low" | "medium" | "high";

export function severityToHeatIntensity(sev: RiskSeverity): HeatIntensity {
  if (sev === "high") return "high";
  if (sev === "medium") return "medium";
  return "low";
}

type GeoAnchor = { lat: number; lng: number; label: string };

/**
 * Resolve free-text geography strings to approximate anchors for equirectangular layout.
 * Ordered from specific to broad; first match wins.
 */
export function resolveGeographyAnchor(geography: string): GeoAnchor | null {
  const s = geography.trim().toLowerCase();
  if (!s || s === "—") return null;

  const rules: Array<{ test: (x: string) => boolean; anchor: GeoAnchor }> = [
    {
      test: (x) => x.includes("hsinchu") || x.includes("taiwan"),
      anchor: { lat: 24.8, lng: 121.01, label: "Taiwan" },
    },
    {
      test: (x) => x.includes("tokyo") || x.includes("japan"),
      anchor: { lat: 35.68, lng: 139.69, label: "Japan" },
    },
    {
      test: (x) => x.includes("singapore"),
      anchor: { lat: 1.35, lng: 103.82, label: "Singapore" },
    },
    {
      test: (x) =>
        x.includes("miami") ||
        x.includes("florida coastal") ||
        (x.includes("florida") && !x.includes("houston")),
      anchor: { lat: 26.2, lng: -80.15, label: "US Atlantic / Gulf" },
    },
    {
      test: (x) => x.includes("houston") || x.includes("gulf coast"),
      anchor: { lat: 29.76, lng: -95.37, label: "US Gulf Coast" },
    },
    {
      test: (x) => x.includes("texas") && !x.includes("houston"),
      anchor: { lat: 31.5, lng: -99.9, label: "Texas" },
    },
    {
      test: (x) => x.includes("california") || x.includes("fresno"),
      anchor: { lat: 36.75, lng: -119.65, label: "California" },
    },
    {
      test: (x) => x.includes("phoenix") || x.includes("arizona"),
      anchor: { lat: 33.45, lng: -112.07, label: "US Southwest" },
    },
    {
      test: (x) => x.includes("new york"),
      anchor: { lat: 40.71, lng: -74.01, label: "US Northeast" },
    },
    {
      test: (x) => x.includes("united states") || x === "usa",
      anchor: { lat: 39.8, lng: -98.58, label: "United States" },
    },
    {
      test: (x) =>
        x.includes("europe") ||
        x.includes(" eu") ||
        x.startsWith("eu ") ||
        x.includes("germany") ||
        x.includes("france") ||
        x.includes("netherlands") ||
        x.includes("brussels") ||
        x.includes("london"),
      anchor: { lat: 50.1, lng: 10.45, label: "Europe" },
    },
    {
      test: (x) => x.includes("middle east") || x.includes("gcc"),
      anchor: { lat: 25.3, lng: 51.2, label: "Gulf / MENA" },
    },
  ];

  for (const { test, anchor } of rules) {
    if (test(s)) return anchor;
  }

  return null;
}

function inferCategory(geography: string): GeographicHotspot["category"] {
  const s = geography.toLowerCase();
  if (
    /taiwan|strait|china|korea|ukraine|russia|mena|middle east|geopolit|sanction|trade policy/.test(
      s
    )
  ) {
    return "geopolitical";
  }
  if (/coast|hurricane|flood|storm|weather|wind|rain|heatwave/.test(s)) {
    return "weather";
  }
  if (/california|climate|carbon|water stress|drought|wildfire/.test(s)) {
    return "climate";
  }
  return "composite";
}

function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Portfolio hotspots from aggregated geography rows (Foundry or mock-backed).
 */
export function deriveHotspotsFromGeoRows(rows: RiskOverviewGeoRow[]): GeographicHotspot[] {
  const out: GeographicHotspot[] = [];
  for (const row of rows) {
    const anchor = resolveGeographyAnchor(row.geography);
    if (!anchor) continue;
    const intensity = severityToHeatIntensity(row.maxSeverity);
    out.push({
      id: slug(`${anchor.label}-${row.geography}`),
      label: anchor.label,
      latitude: anchor.lat,
      longitude: anchor.lng,
      intensity,
      category: inferCategory(row.geography),
      summary: `${row.assetCount} position${row.assetCount === 1 ? "" : "s"} · max alert ${row.maxSeverity}`,
      assetCount: row.assetCount,
    });
  }
  return mergeNearbyHotspots(out);
}

/**
 * Supplement map with top risky assets whose geography adds a distinct point.
 */
export function mergeAssetAnchors(
  hotspots: GeographicHotspot[],
  assets: RiskOverviewAssetRow[],
  limit = 6
): GeographicHotspot[] {
  const seen = new Set(hotspots.map((h) => `${h.latitude.toFixed(1)},${h.longitude.toFixed(1)}`));
  const extra: GeographicHotspot[] = [];
  for (const a of assets) {
    const anchor = resolveGeographyAnchor(a.geography);
    if (!anchor) continue;
    const key = `${anchor.lat.toFixed(1)},${anchor.lng.toFixed(1)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    extra.push({
      id: slug(`asset-${a.assetId}-${anchor.label}`),
      label: anchor.label,
      latitude: anchor.lat,
      longitude: anchor.lng,
      intensity: severityToHeatIntensity(a.severity),
      category: inferCategory(a.geography),
      summary: a.topRisk,
      assetCount: 1,
    });
    if (extra.length >= limit) break;
  }
  return mergeNearbyHotspots([...hotspots, ...extra]);
}

/** Merge points that land on the same rounded cell to avoid duplicate blooms. */
function mergeNearbyHotspots(spots: GeographicHotspot[]): GeographicHotspot[] {
  const m = new Map<string, GeographicHotspot>();
  const rank: Record<HeatIntensity, number> = { low: 0, medium: 1, high: 2 };
  for (const s of spots) {
    const key = `${s.latitude.toFixed(1)}_${s.longitude.toFixed(1)}`;
    const cur = m.get(key);
    if (!cur) {
      m.set(key, { ...s });
      continue;
    }
    cur.assetCount += s.assetCount;
    if (rank[s.intensity] > rank[cur.intensity]) cur.intensity = s.intensity;
    cur.summary = `${cur.assetCount} positions · blended severity`;
    if (s.summary.length > cur.summary.length) cur.summary = s.summary;
  }
  return Array.from(m.values()).sort((a, b) => rank[b.intensity] - rank[a.intensity]);
}

/** Curated fallback when ontology is off or anchors cannot be resolved — still looks intentional. */
export const SHOWCASE_GEO_HOTSPOTS: GeographicHotspot[] = [
  {
    id: "showcase-gulf",
    label: "US Gulf Coast",
    latitude: 29.2,
    longitude: -91.5,
    intensity: "high",
    category: "weather",
    summary: "Hurricane & energy corridor exposure (illustrative)",
    assetCount: 2,
  },
  {
    id: "showcase-taiwan",
    label: "Taiwan Strait",
    latitude: 24.5,
    longitude: 121.2,
    intensity: "high",
    category: "geopolitical",
    summary: "Semiconductor & trade lane concentration",
    assetCount: 1,
  },
  {
    id: "showcase-eu",
    label: "EU policy",
    latitude: 50.2,
    longitude: 8.7,
    intensity: "medium",
    category: "geopolitical",
    summary: "Regulatory & energy transition overlay",
    assetCount: 2,
  },
  {
    id: "showcase-sg",
    label: "Singapore",
    latitude: 1.35,
    longitude: 103.85,
    intensity: "low",
    category: "composite",
    summary: "Logistics & APAC hub",
    assetCount: 1,
  },
];

export function buildGeographicHeatmapModel(input: {
  enabled: boolean;
  loading: boolean;
  highRiskGeographies: RiskOverviewGeoRow[];
  topRiskyAssets: RiskOverviewAssetRow[];
}): { hotspots: GeographicHotspot[]; source: "portfolio" | "showcase" | "blended" } {
  const derived = deriveHotspotsFromGeoRows(input.highRiskGeographies);
  const merged =
    derived.length > 0
      ? mergeAssetAnchors(derived, input.topRiskyAssets, 5)
      : mergeAssetAnchors([], input.topRiskyAssets, 8);

  if (!input.enabled) {
    return { hotspots: SHOWCASE_GEO_HOTSPOTS, source: "showcase" };
  }

  if (merged.length === 0) {
    return { hotspots: SHOWCASE_GEO_HOTSPOTS, source: "showcase" };
  }

  if (merged.length < 3) {
    const filler = SHOWCASE_GEO_HOTSPOTS.filter(
      (s) =>
        !merged.some(
          (m) =>
            Math.hypot(m.latitude - s.latitude, m.longitude - s.longitude) < 9
        )
    );
    return {
      hotspots: [...merged, ...filler].slice(0, 6),
      source: "blended",
    };
  }

  return { hotspots: merged.slice(0, 8), source: "portfolio" };
}
