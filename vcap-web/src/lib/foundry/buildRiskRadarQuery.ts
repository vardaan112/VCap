export { buildRiskRadar } from "@varnicap/sdk";
import type { RiskRadarPoint } from "@/lib/asset-detail";

export type FoundryRiskRadarPayload = {
  weather: number;
  climate: number;
  geoTrade: number;
  liquidity: number;
  regulatory: number;
  concentration: number;
  headline: string;
  evidence: string;
};

function clampScore(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.min(100, Math.max(0, Math.round(n)));
}

function readNum(o: Record<string, unknown>, k: string): number {
  const v = o[k];
  if (typeof v === "bigint") return clampScore(Number(v));
  if (typeof v === "number") return clampScore(v);
  if (typeof v === "string") return clampScore(Number(v));
  return 0;
}

function readStr(o: Record<string, unknown>, k: string): string {
  const v = o[k];
  return typeof v === "string" ? v : v != null ? String(v) : "";
}

/** Unwrap wire/SDK shapes: `{ value }`, `{ data }`, one level of nesting. */
function unwrapRiskRadarRaw(raw: unknown): Record<string, unknown> | null {
  let cur: unknown = raw;
  if (typeof cur === "string") {
    try {
      cur = JSON.parse(cur) as unknown;
    } catch {
      return null;
    }
  }
  for (let i = 0; i < 3 && cur && typeof cur === "object"; i++) {
    const o = cur as Record<string, unknown>;
    if (
      "weather" in o ||
      "climate" in o ||
      "headline" in o ||
      "evidence" in o
    ) {
      return o;
    }
    if ("geoTrade" in o || "geo_trade" in o) {
      return o;
    }
    if ("value" in o && o.value != null) {
      cur = o.value;
      continue;
    }
    if ("data" in o && o.data != null) {
      cur = o.data;
      continue;
    }
    break;
  }
  if (!cur || typeof cur !== "object") return null;
  return cur as Record<string, unknown>;
}

function normalizeKeys(o: Record<string, unknown>): Record<string, unknown> {
  const geo = o.geoTrade ?? o.geo_trade ?? o["geo-trade"];
  const out = { ...o };
  if (geo !== undefined && o.geoTrade === undefined) {
    out.geoTrade = geo;
  }
  return out;
}

function hasScoreLike(o: Record<string, unknown>): boolean {
  const keys = [
    "weather",
    "climate",
    "geoTrade",
    "geo_trade",
    "liquidity",
    "regulatory",
    "concentration",
  ];
  return keys.some((k) => {
    const v = o[k];
    return (
      typeof v === "number" ||
      typeof v === "string" ||
      typeof v === "bigint"
    );
  });
}

/** Normalize OSDK struct / JSON / string payloads into a typed struct. */
export function parseRiskRadarPayload(
  raw: unknown
): FoundryRiskRadarPayload | null {
  const flat = unwrapRiskRadarRaw(raw);
  if (!flat) return null;

  const o = normalizeKeys(flat);
  if (
    !hasScoreLike(o) &&
    !readStr(o, "headline") &&
    !readStr(o, "evidence")
  ) {
    return null;
  }

  return {
    weather: readNum(o, "weather"),
    climate: readNum(o, "climate"),
    geoTrade: readNum(o, "geoTrade") || readNum(o, "geo_trade"),
    liquidity: readNum(o, "liquidity"),
    regulatory: readNum(o, "regulatory"),
    concentration: readNum(o, "concentration"),
    headline: readStr(o, "headline"),
    evidence: readStr(o, "evidence"),
  };
}

export function riskRadarPayloadToChart(
  p: FoundryRiskRadarPayload
): RiskRadarPoint[] {
  return [
    { factor: "Weather", score: p.weather },
    { factor: "Climate", score: p.climate },
    { factor: "Geo / trade", score: p.geoTrade },
    { factor: "Liquidity", score: p.liquidity },
    { factor: "Regulatory", score: p.regulatory },
    { factor: "Concentration", score: p.concentration },
  ];
}
