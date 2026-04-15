import type { Asset, RiskSeverity } from "@/lib/mock-data";

export interface RiskRadarPoint {
  factor: string;
  score: number;
}

/** Normalized row for the Alerts & events card (Foundry alerts + linked signals). */
export type AssetTimelineSourceType = "alert" | "weather" | "climate" | "geo";

export interface AssetTimelineItem {
  id: string;
  title: string;
  description: string;
  severity: RiskSeverity;
  /** Display date; empty when ontology has no usable timestamp */
  dateLabel: string;
  sourceType: AssetTimelineSourceType;
}

export interface AssetDetail extends Asset {
  radar: RiskRadarPoint[];
  aiExplanation: string;
  actions: string[];
  locationNote: string | null;
  ownership: string;
}

const detailById: Record<string, Omit<AssetDetail, keyof Asset>> = {
  "AST-001": {
    radar: [
      { factor: "Weather", score: 92 },
      { factor: "Climate", score: 68 },
      { factor: "Liquidity", score: 42 },
      { factor: "Regulatory", score: 28 },
      { factor: "Geo / trade", score: 35 },
      { factor: "Concentration", score: 48 },
    ],
    aiExplanation:
      "This asset sits in a Gulf-adjacent industrial corridor where named storm frequency and flood surge drive outsized tail risk. Insurance towers are in force, but wind and named-storm deductibles could leave a material retained layer if a major hurricane makes landfall within 72 hours. Near-term cash flows are resilient, but physical disruption could impair throughput for 2–6 weeks.",
    actions: [
      "Confirm storm coverage and aggregate deductibles with risk manager (48h).",
      "Stress-test 30d NOI impact under Category 3–4 scenarios.",
      "Review business interruption sublimits vs actual fixed costs.",
    ],
    locationNote:
      "Primary exposure: Gulf Coast logistics cluster (lat/long on file). Map overlay shows storm track intersecting pads.",
    ownership: "North Star Family Office PF-001 · industrial sleeve.",
  },
  "AST-002": {
    radar: [
      { factor: "Weather", score: 78 },
      { factor: "Climate", score: 55 },
      { factor: "Liquidity", score: 44 },
      { factor: "Regulatory", score: 32 },
      { factor: "Geo / trade", score: 28 },
      { factor: "Concentration", score: 40 },
    ],
    aiExplanation:
      "Coastal multifamily book with meaningful wind and named-storm exposure. Occupancy has been resilient, but insurance renewal cycles and flood zones could pressure NOI if storm frequency rises. Monitor rent growth vs cap-ex for roof and envelope hardening.",
    actions: [
      "Roll up insurance towers and flood coverage across all assets in sleeve.",
      "Compare modeled surge to FEMA updates post-last season.",
    ],
    locationNote:
      "Florida Gulf Coast concentration; map layers show overlap with latest advisory polygon.",
    ownership: "North Star Family Office PF-001 · residential sleeve.",
  },
  "AST-003": {
    radar: [
      { factor: "Weather", score: 22 },
      { factor: "Climate", score: 35 },
      { factor: "Liquidity", score: 78 },
      { factor: "Regulatory", score: 30 },
      { factor: "Geo / trade", score: 62 },
      { factor: "Concentration", score: 55 },
    ],
    aiExplanation:
      "Listed semiconductor exposure with elevated sensitivity to Asia-Pacific fabs and export-control headlines. Liquidity is strong, but multiples can re-rate faster than earnings if supply shocks or sanctions tighten.",
    actions: [
      "Pair sleeve vs policy caps on single-name and sector.",
      "Scenario: 10% shock to Asia-linked revenue share for top contributors.",
    ],
    locationNote: null,
    ownership: "North Star Family Office PF-001 · PE sleeve.",
  },
};

export function getAssetDetail(asset: Asset): AssetDetail {
  const extra = detailById[asset.id];
  if (extra) {
    return { ...asset, ...extra };
  }
  return {
    ...asset,
    radar: [
      { factor: "Weather", score: 25 },
      { factor: "Climate", score: 30 },
      { factor: "Liquidity", score: asset.liquidity === "Locked" ? 35 : 70 },
      { factor: "Regulatory", score: 40 },
      { factor: "Geo / trade", score: 38 },
      { factor: "Concentration", score: 45 },
    ],
    aiExplanation: `This ${asset.type.toLowerCase()} position represents ${asset.pctOfBook.toFixed(1)}% of the book with primary exposure in ${asset.geography}. Key monitoring themes include ${asset.topRisk.toLowerCase()} and liquidity terms (${asset.liquidity}).`,
    actions: [
      "Reconfirm valuation source and mark frequency.",
      "Align exposure with IPS concentration guidelines.",
      "Set calendar reminder for next manager call / data room refresh.",
    ],
    locationNote:
      asset.type === "Real estate" || asset.type === "Operating business"
        ? `Geographic anchor: ${asset.geography}. Detailed map available when connected to data providers.`
        : null,
    ownership: `${asset.entity} · See cap table in data room.`,
  };
}

/** Demo timeline when Foundry has no object (mock asset detail). */
export function getTimelineForAsset(assetId: string): AssetTimelineItem[] {
  const base: AssetTimelineItem[] = [
    {
      id: "ev-1",
      dateLabel: "Mar 27, 2026",
      title: "NOAA escalates Gulf disturbance",
      description: "Track shifted west; monitoring cone expanded.",
      severity: "medium",
      sourceType: "weather",
    },
    {
      id: "ev-2",
      dateLabel: "Mar 24, 2026",
      title: "Insurance renewal — property schedule",
      description: "Broker confirms windstorm sublimit unchanged YoY.",
      severity: "low",
      sourceType: "alert",
    },
    {
      id: "ev-3",
      dateLabel: "Mar 18, 2026",
      title: "Rent roll update — Bayview / Gulf sleeve",
      description: "Occupancy stable; one renewal pending.",
      severity: "low",
      sourceType: "alert",
    },
  ];
  if (assetId === "AST-001" || assetId === "AST-002") {
    return base;
  }
  return [
    {
      id: "ev-a",
      dateLabel: "Mar 26, 2026",
      title: "Quarterly risk scan completed",
      description: "No new policy breaches; watchlist unchanged.",
      severity: "low",
      sourceType: "alert",
    },
    {
      id: "ev-b",
      dateLabel: "Mar 12, 2026",
      title: "Manager letter — positioning",
      description: "Slight reduction in Asia supplier exposure.",
      severity: "low",
      sourceType: "geo",
    },
  ];
}
