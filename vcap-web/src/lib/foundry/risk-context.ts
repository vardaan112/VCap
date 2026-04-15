import { isOk } from "@osdk/client";
import {
  Alerts,
  Assets,
  ClimateRiskUsCounty,
  GeopoliticalEventSignals,
  Portfolio,
  Recommendations,
  WeatherSignals,
  assetRiskSumary,
  buildRiskRadar,
  buildSuggestedActions,
} from "@varnicap/sdk";
import type { RiskRadarPoint } from "@/lib/asset-detail";
import { getAssetDetail, getTimelineForAsset } from "@/lib/asset-detail";
import { ASSETS, type RiskSeverity } from "@/lib/mock-data";
import { getFoundryClient } from "@/lib/foundry/client";
import {
  getMissingFoundryEnvVars,
  isFoundryConfigured,
} from "@/lib/foundry/config";
import {
  parseRiskRadarPayload,
  riskRadarPayloadToChart,
  type FoundryRiskRadarPayload,
} from "@/lib/foundry/buildRiskRadarQuery";
import type { AssetTimelineItem } from "@/lib/asset-detail";
import type { LocationAlertBucket, LocationTopSignal } from "@/lib/foundry/location-context";
import { alertBucketFromTimeline } from "@/lib/foundry/location-context";

export type FoundryRecommendationVM = {
  id: string;
  title: string;
  actionText: string;
  priority?: string;
};

export type FoundrySignalRow = {
  id: string;
  title: string;
  subtitle?: string;
};

export type NormalizedSuggestedAction = {
  id: string;
  title: string;
  actionText: string;
  priority: string;
  rationale: string;
  sourceType: string;
};

/** Unified action row for ontology recommendations, AIP `buildSuggestedActions`, or derived attention. */
export type ActionItemOrigin = "recommendation" | "generated" | "derived";

export type MergedActionItem = {
  id: string;
  assetId: string;
  assetName: string;
  title: string;
  actionText: string;
  priority: string;
  rationale: string;
  sourceType: string;
  status: string;
  origin: ActionItemOrigin;
};

function maxRiskSeverity(a: RiskSeverity, b: RiskSeverity): RiskSeverity {
  const r: Record<RiskSeverity, number> = { low: 0, medium: 1, high: 2 };
  return r[a] >= r[b] ? a : b;
}

/** Highest severity across linked alerts (for derived “attention” actions). */
export function maxSeverityFromAlerts(alerts: Alerts.OsdkInstance[]): RiskSeverity {
  let s: RiskSeverity = "low";
  for (const al of normalizeFoundryLinkedList<Alerts.OsdkInstance>(alerts)) {
    s = maxRiskSeverity(s, mapSeverity(al.severity));
  }
  return s;
}

/**
 * Treat empty/missing status as open; common closed states filtered out.
 */
export function isRecommendationOpen(r: Recommendations.OsdkInstance): boolean {
  const raw = r.status?.trim().toLowerCase() ?? "";
  if (!raw) return true;
  return !["closed", "complete", "completed", "done", "resolved", "dismissed", "cancelled"].includes(
    raw
  );
}

export function mergedActionItemToNormalized(m: MergedActionItem): NormalizedSuggestedAction {
  const sourceType =
    m.origin === "recommendation"
      ? "ontology"
      : m.origin === "derived"
        ? "derived"
        : m.sourceType;
  return {
    id: m.id,
    title: m.title,
    actionText: m.actionText,
    priority: m.priority,
    rationale: m.rationale,
    sourceType,
  };
}

/**
 * Prefer open ontology recommendations, else AIP `buildSuggestedActions` output,
 * else a single derived item when max alert severity is high.
 */
export function buildMergedActionItemsForAsset(input: {
  assetId: string;
  assetName: string;
  recommendations: Recommendations.OsdkInstance[];
  aipRaw: unknown;
  alerts: Alerts.OsdkInstance[];
}): MergedActionItem[] {
  const { assetId, assetName, recommendations, aipRaw, alerts } = input;
  const recs = normalizeFoundryLinkedList<Recommendations.OsdkInstance>(recommendations);
  const openRecs = recs.filter(isRecommendationOpen);

  if (openRecs.length > 0) {
    return openRecs.map((r) => ({
      id: r.recommendationId,
      assetId,
      assetName,
      title: r.title ?? "Recommendation",
      actionText: r.actionText ?? "",
      priority: r.priority ?? "—",
      rationale: "",
      sourceType: "ontology",
      status: r.status?.trim() || "open",
      origin: "recommendation",
    }));
  }

  const fromAip = normalizeSuggestedActionsOutput(aipRaw, assetId);
  if (fromAip.length > 0) {
    return fromAip.map((a) => ({
      id: a.id,
      assetId,
      assetName,
      title: a.title,
      actionText: a.actionText,
      priority: a.priority,
      rationale: a.rationale,
      sourceType: a.sourceType,
      status: "proposed",
      origin: "generated" as const,
    }));
  }

  if (maxSeverityFromAlerts(alerts) === "high") {
    return [
      {
        id: `derived-attention-${assetId}`,
        assetId,
        assetName,
        title: "Review elevated exposure",
        actionText:
          "Review this position and linked alerts given current high-severity signals on the asset.",
        priority: "high",
        rationale:
          "No open recommendation or generated action on file; attention driven by linked alert severity.",
        sourceType: "risk-derived",
        status: "attention",
        origin: "derived",
      },
    ];
  }

  return [];
}

export type AssetRiskRadarBundle = {
  chartData: RiskRadarPoint[];
  headline: string | null;
  evidence: string | null;
  rawPayload: FoundryRiskRadarPayload | null;
};

/**
 * OSDK `fetchPage` and some wire paths may return `data` as an array, a single
 * object, null, or wrapped as `{ value: T[] }` / `{ data: T[] }`. Normalize to a
 * plain array before any `.map()` / `.reduce()` in this module.
 */
export function normalizeFoundryLinkedList<T>(input: unknown): T[] {
  if (input == null) return [];

  let cur: unknown = input;
  for (let depth = 0; depth < 6; depth++) {
    if (Array.isArray(cur)) {
      return cur as T[];
    }
    if (typeof cur === "object") {
      const o = cur as Record<string, unknown>;
      if ("value" in o && o.value !== undefined) {
        cur = o.value;
        continue;
      }
      if ("data" in o && o.data !== undefined) {
        cur = o.data;
        continue;
      }
    }
    break;
  }

  if (cur != null && typeof cur === "object" && !Array.isArray(cur)) {
    return [cur as T];
  }

  return [];
}

/** Normalize a fetchPage result’s `.data` field to a safe array. */
function normalizePageData<T>(page: { data?: unknown }): T[] {
  return normalizeFoundryLinkedList<T>(page.data);
}

/** Milliseconds for sorting; 0 when no date on the object. */
function timelineSortMs(d: unknown): number {
  if (d == null) return 0;
  try {
    const dt = d instanceof Date ? d : new Date(String(d));
    if (Number.isNaN(dt.getTime())) return 0;
    return dt.getTime();
  } catch {
    return 0;
  }
}

/**
 * Display date for timeline rows. Returns "" when missing so the UI can omit the date line
 * instead of showing an em dash placeholder.
 */
function timelineDateLabelDisplay(d: unknown): string {
  if (d == null) return "";
  try {
    const dt = d instanceof Date ? d : new Date(String(d));
    if (Number.isNaN(dt.getTime())) return "";
    return dt.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

/** Map ontology numeric scores (0–100-ish) to UI severity tiers. */
function numericScoreToRiskSeverity(score: number | undefined): RiskSeverity {
  if (score == null || !Number.isFinite(Number(score))) return "low";
  const s = Number(score);
  if (s >= 70) return "high";
  if (s >= 40) return "medium";
  return "low";
}

type TimelineRow = AssetTimelineItem & { _sortMs: number };

/**
 * Merges alerts, weather, climate, and geo into one timeline for the Alerts & events card.
 * Sorted by severity (high → low) then recency. Omits rows with no usable title.
 */
export function buildMergedAssetTimeline(
  alerts: Alerts.OsdkInstance[],
  weather: WeatherSignals.OsdkInstance[],
  climate: ClimateRiskUsCounty.OsdkInstance[],
  geo: GeopoliticalEventSignals.OsdkInstance[]
): AssetTimelineItem[] {
  const rows: TimelineRow[] = [];

  for (const a of alerts) {
    const headline = a.headline?.trim();
    const alertType = a.alertType?.trim();
    const title = headline || alertType;
    if (!title) continue;
    const impact = a.impactEstimate?.trim();
    const description = impact || headline || alertType || "";
    const sev = mapSeverity(a.severity);
    const d = a.createdAt;
    rows.push({
      id: a.alertId,
      title,
      description,
      severity: sev,
      dateLabel: timelineDateLabelDisplay(d),
      sourceType: "alert",
      _sortMs: timelineSortMs(d),
    });
  }

  for (const w of weather) {
    const title = w.hazardType?.trim() || w.summary?.trim();
    if (!title) continue;
    const description = [w.region, w.forecastWindow, w.summary]
      .filter(Boolean)
      .join(" · ")
      .trim();
    const d = w.signalDate;
    rows.push({
      id: w.weatherSignalId,
      title,
      description,
      severity: numericScoreToRiskSeverity(w.severityScore),
      dateLabel: timelineDateLabelDisplay(d),
      sourceType: "weather",
      _sortMs: timelineSortMs(d),
    });
  }

  for (const c of climate) {
    const title =
      c.hazardType?.trim() ||
      [c.county, c.state].filter(Boolean).join(", ").trim();
    if (!title) continue;
    const eal = c.expectedAnnualLossRate;
    const description = [
      eal != null && Number.isFinite(Number(eal))
        ? `Expected annual loss rate: ${eal}`
        : "",
      c.socialVulnerability,
      c.sourceProvider,
    ]
      .filter(Boolean)
      .join(" · ");
    rows.push({
      id: c.climateRiskId,
      title,
      description,
      severity: numericScoreToRiskSeverity(c.riskIndexScore),
      dateLabel: "",
      sourceType: "climate",
      _sortMs: 0,
    });
  }

  for (const g of geo) {
    const title = g.eventClass?.trim() || g.summary?.trim();
    if (!title) continue;
    const description = [g.country, g.lookbackWindow, g.gdeltTheme]
      .filter(Boolean)
      .join(" · ");
    rows.push({
      id: g.geoSignalId,
      title,
      description,
      severity: numericScoreToRiskSeverity(g.severityScore),
      dateLabel: "",
      sourceType: "geo",
      _sortMs: 0,
    });
  }

  rows.sort((a, b) => {
    const sevCmp = rankSeverity(b.severity) - rankSeverity(a.severity);
    if (sevCmp !== 0) return sevCmp;
    return b._sortMs - a._sortMs;
  });

  return rows.map(({ _sortMs: _m, ...rest }) => rest);
}

/** Row stored under `["asset", assetId]` */
export type AssetFoundationRow =
  | {
      kind: "foundry";
      asset: Assets.OsdkInstance;
      portfolio: Portfolio.OsdkInstance | null;
    }
  | {
      kind: "mock";
      assetId: string;
    }
  | {
      kind: "error";
      message: string;
    }
  | {
      kind: "unconfigured";
      message: string;
    };

function looksLikeFoundryNotFound(message: string): boolean {
  const m = message.toLowerCase();
  return (
    (m.includes("single result") && m.includes("0")) ||
    m.includes("got 0 instead") ||
    /\b0\s+results?\b/.test(m)
  );
}

function looksLikeAuthError(message: string): boolean {
  const m = message.toLowerCase();
  return (
    m.includes("401") ||
    m.includes("403") ||
    m.includes("unauthorized") ||
    m.includes("not authenticated") ||
    m.includes("authentication")
  );
}

export function mapSeverity(s: string | undefined): RiskSeverity {
  const x = (s ?? "").toLowerCase();
  if (x.includes("high") || x.includes("critical") || x.includes("severe")) {
    return "high";
  }
  if (x.includes("medium") || x.includes("moderate")) {
    return "medium";
  }
  return "low";
}

function maxSeverity(a: RiskSeverity, b: RiskSeverity): RiskSeverity {
  const rank: Record<RiskSeverity, number> = { low: 0, medium: 1, high: 2 };
  return rank[a] >= rank[b] ? a : b;
}

function rankSeverity(s: RiskSeverity): number {
  switch (s) {
    case "high":
      return 2;
    case "medium":
      return 1;
    default:
      return 0;
  }
}

export function fmtDate(d: unknown): string {
  if (d == null) return "—";
  try {
    const dt = d instanceof Date ? d : new Date(String(d));
    if (Number.isNaN(dt.getTime())) return "—";
    return dt.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

function liquidityScore(bucket: string | undefined): number {
  const b = (bucket ?? "").toLowerCase();
  if (b.includes("t+0") || b.includes("immediate")) return 82;
  if (b.includes("t+1") || b.includes("t+2")) return 70;
  if (b.includes("t+30")) return 55;
  if (b.includes("t+90")) return 42;
  if (b.includes("lock")) return 28;
  return 50;
}

export function pickTopWeather(
  weather: WeatherSignals.OsdkInstance[]
): LocationTopSignal | null {
  if (!weather.length) return null;
  let best = weather[0];
  let bestScore = best.severityScore ?? 0;
  for (let i = 1; i < weather.length; i++) {
    const w = weather[i];
    const s = w.severityScore ?? 0;
    if (s > bestScore) {
      best = w;
      bestScore = s;
    }
  }
  return {
    id: best.weatherSignalId,
    title: best.hazardType ?? best.summary ?? "Weather signal",
    subtitle: [best.region, best.forecastWindow].filter(Boolean).join(" · "),
  };
}

export function pickTopClimate(
  climate: ClimateRiskUsCounty.OsdkInstance[]
): LocationTopSignal | null {
  if (!climate.length) return null;
  let best = climate[0];
  let bestScore = best.riskIndexScore ?? 0;
  for (let i = 1; i < climate.length; i++) {
    const c = climate[i];
    const s = c.riskIndexScore ?? 0;
    if (s > bestScore) {
      best = c;
      bestScore = s;
    }
  }
  return {
    id: best.climateRiskId,
    title: best.hazardType ?? best.county ?? "Climate risk",
    subtitle: [best.county, best.state, best.sourceProvider]
      .filter(Boolean)
      .join(" · "),
  };
}

export function pickTopGeo(
  geo: GeopoliticalEventSignals.OsdkInstance[]
): LocationTopSignal | null {
  if (!geo.length) return null;
  let best = geo[0];
  let bestScore = best.severityScore ?? 0;
  for (let i = 1; i < geo.length; i++) {
    const g = geo[i];
    const s = g.severityScore ?? 0;
    if (s > bestScore) {
      best = g;
      bestScore = s;
    }
  }
  return {
    id: best.geoSignalId,
    title: best.eventClass ?? best.summary ?? "Geopolitical signal",
    subtitle: [best.country, best.lookbackWindow].filter(Boolean).join(" · "),
  };
}

export function buildRadar(
  exposureScore: number | undefined,
  liquidityBucket: string | undefined,
  weather: WeatherSignals.OsdkInstance[],
  climate: ClimateRiskUsCounty.OsdkInstance[],
  geo: GeopoliticalEventSignals.OsdkInstance[]
): RiskRadarPoint[] {
  const wMax = weather.reduce(
    (m, o) => Math.max(m, o.severityScore ?? 0),
    0
  );
  const cMax = climate.reduce(
    (m, o) => Math.max(m, o.riskIndexScore ?? 0),
    0
  );
  const gMax = geo.reduce((m, o) => Math.max(m, o.severityScore ?? 0), 0);

  const weatherScore =
    wMax > 0
      ? Math.min(100, Math.round(wMax))
      : Math.min(100, (exposureScore ?? 35) + 10);
  const climateScore =
    cMax > 0
      ? Math.min(100, Math.round(cMax))
      : Math.min(100, exposureScore ?? 35);
  const geoScore =
    gMax > 0
      ? Math.min(100, Math.round(gMax))
      : Math.min(100, (exposureScore ?? 30) + 5);

  return [
    { factor: "Weather", score: weatherScore },
    { factor: "Climate", score: climateScore },
    { factor: "Liquidity", score: liquidityScore(liquidityBucket) },
    {
      factor: "Regulatory",
      score: Math.min(100, 25 + (exposureScore ?? 20) / 4),
    },
    { factor: "Geo / trade", score: geoScore },
    { factor: "Concentration", score: Math.min(100, (exposureScore ?? 40) + 8) },
  ];
}

export async function loadAssetFoundation(
  assetId: string
): Promise<AssetFoundationRow> {
  if (!isFoundryConfigured()) {
    const missing = getMissingFoundryEnvVars();
    return {
      kind: "unconfigured",
      message: `Foundry environment variables are missing: ${missing.join(", ")}. Add them to vcap-web/.env.local and restart the dev server (run npm run dev from the vcap-web folder).`,
    };
  }

  const client = getFoundryClient();
  const res = await client(Assets).fetchOneWithErrors(assetId);
  if (!isOk(res)) {
    const msg = res.error?.message ?? "Unable to load asset";
    const mockRow = ASSETS.find((a) => a.id === assetId);
    if (
      mockRow &&
      !looksLikeAuthError(msg) &&
      looksLikeFoundryNotFound(msg)
    ) {
      return { kind: "mock", assetId };
    }
    return { kind: "error", message: msg };
  }

  const asset = res.value;
  const portfolioRes = await asset.$link.portfolio.fetchOneWithErrors();
  const portfolio = isOk(portfolioRes) ? portfolioRes.value : null;
  return { kind: "foundry", asset, portfolio };
}

export async function loadAlertsForAsset(
  asset: Assets.OsdkInstance
): Promise<Alerts.OsdkInstance[]> {
  const page = await asset.$link.alerts.fetchPage({ $pageSize: 200 });
  return normalizePageData<Alerts.OsdkInstance>(page);
}

export async function loadWeatherForAsset(
  asset: Assets.OsdkInstance
): Promise<WeatherSignals.OsdkInstance[]> {
  const page = await asset.$link.weatherSignals.fetchPage({ $pageSize: 80 });
  return normalizePageData<WeatherSignals.OsdkInstance>(page);
}

export async function loadClimateForAsset(
  asset: Assets.OsdkInstance
): Promise<ClimateRiskUsCounty.OsdkInstance[]> {
  const page = await asset.$link.climateRiskUsCounties.fetchPage({
    $pageSize: 80,
  });
  return normalizePageData<ClimateRiskUsCounty.OsdkInstance>(page);
}

export async function loadGeoForAsset(
  asset: Assets.OsdkInstance
): Promise<GeopoliticalEventSignals.OsdkInstance[]> {
  const page = await asset.$link.geopoliticalEventSignals.fetchPage({
    $pageSize: 80,
  });
  return normalizePageData<GeopoliticalEventSignals.OsdkInstance>(page);
}

export async function loadRecommendationsForAlerts(
  alerts: Alerts.OsdkInstance[]
): Promise<Recommendations.OsdkInstance[]> {
  const alertList = normalizeFoundryLinkedList<Alerts.OsdkInstance>(alerts);
  const recPages = await Promise.all(
    alertList.map((a) => a.$link.recommendations.fetchPage({ $pageSize: 50 }))
  );
  return recPages.flatMap((p) => normalizePageData<Recommendations.OsdkInstance>(p));
}

export function recommendationToVm(
  r: Recommendations.OsdkInstance
): FoundryRecommendationVM {
  return {
    id: r.recommendationId,
    title: r.title ?? "Recommendation",
    actionText: r.actionText ?? "",
    priority: r.priority ?? undefined,
  };
}

export function recommendationToNormalized(
  r: Recommendations.OsdkInstance
): NormalizedSuggestedAction {
  return {
    id: r.recommendationId,
    title: r.title ?? "Recommendation",
    actionText: r.actionText ?? "",
    priority: r.priority ?? "—",
    rationale: "",
    sourceType: "ontology",
  };
}

function isSuggestedActionShape(o: unknown): o is Record<string, unknown> {
  return o != null && typeof o === "object";
}

/** Runtime: single struct, array of structs, or wrapped shapes from Logic. */
export function normalizeSuggestedActionsOutput(
  raw: unknown,
  assetId: string
): NormalizedSuggestedAction[] {
  if (raw == null) return [];

  let cur: unknown = raw;
  if (typeof cur === "string") {
    try {
      cur = JSON.parse(cur) as unknown;
    } catch {
      return [];
    }
  }

  if (Array.isArray(cur)) {
    const out: NormalizedSuggestedAction[] = [];
    for (const item of cur) {
      if (!isSuggestedActionShape(item)) continue;
      const title = item.title;
      const actionText = item.actionText;
      const priority = item.priority;
      const rationale = item.rationale;
      const sourceType = item.sourceType;
      if (
        typeof title !== "string" ||
        typeof actionText !== "string" ||
        typeof priority !== "string" ||
        typeof rationale !== "string" ||
        typeof sourceType !== "string"
      ) {
        continue;
      }
      out.push({
        id: `aip-${assetId}-${out.length}`,
        title,
        actionText,
        priority,
        rationale,
        sourceType,
      });
    }
    return out;
  }

  if (typeof cur === "object" && cur !== null && "value" in cur) {
    return normalizeSuggestedActionsOutput(
      (cur as { value: unknown }).value,
      assetId
    );
  }

  if (typeof cur === "object" && cur !== null && "data" in cur) {
    return normalizeSuggestedActionsOutput(
      (cur as { data: unknown }).data,
      assetId
    );
  }

  if (!isSuggestedActionShape(cur)) return [];
  const o = cur as Record<string, unknown>;
  const title = o.title;
  const actionText = o.actionText;
  const priority = o.priority;
  const rationale = o.rationale;
  const sourceType = o.sourceType;
  if (
    typeof title === "string" &&
    typeof actionText === "string" &&
    typeof priority === "string" &&
    typeof rationale === "string" &&
    typeof sourceType === "string"
  ) {
    return [
      {
        id: `aip-${assetId}`,
        title,
        actionText,
        priority,
        rationale,
        sourceType,
      },
    ];
  }

  return [];
}

export async function executeAiSummary(
  asset: Assets.OsdkInstance
): Promise<string | null> {
  const client = getFoundryClient();
  const q = client(assetRiskSumary);
  const text = await q.executeFunction({ asset });
  return text ?? null;
}

export async function executeRiskRadar(
  asset: Assets.OsdkInstance
): Promise<AssetRiskRadarBundle> {
  const client = getFoundryClient();
  const raw = (await client(buildRiskRadar).executeFunction({
    asset,
  })) as unknown;
  const payload = parseRiskRadarPayload(raw);
  if (payload) {
    return {
      chartData: riskRadarPayloadToChart(payload),
      headline: payload.headline || null,
      evidence: payload.evidence || null,
      rawPayload: payload,
    };
  }
  return {
    chartData: [],
    headline: null,
    evidence: null,
    rawPayload: null,
  };
}

export async function executeSuggestedActions(
  asset: Assets.OsdkInstance
): Promise<unknown> {
  const client = getFoundryClient();
  return client(buildSuggestedActions).executeFunction({ asset });
}

export function mergeSuggestedActionsForUi(
  recommendations: Recommendations.OsdkInstance[],
  aipRaw: unknown,
  assetId: string,
  options?: { assetName?: string; alerts?: Alerts.OsdkInstance[] }
): NormalizedSuggestedAction[] {
  const items = buildMergedActionItemsForAsset({
    assetId,
    assetName: options?.assetName ?? "",
    recommendations,
    aipRaw,
    alerts: options?.alerts ?? [],
  });
  return items.map(mergedActionItemToNormalized);
}

export type OntologyDetailSlice = {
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
  radarFallback: RiskRadarPoint[];
  locationNote: string | null;
  alertsTimeline: AssetTimelineItem[];
  recommendationsVm: FoundryRecommendationVM[];
  weatherSignals: FoundrySignalRow[];
  climateRisks: FoundrySignalRow[];
  geoSignals: FoundrySignalRow[];
  latitude: number | null;
  longitude: number | null;
  country: string | null;
  locationWeatherMax: number;
  locationClimateMax: number;
  locationGeoMax: number;
  locationTopAlertBucket: LocationAlertBucket;
  locationTopWeather: LocationTopSignal | null;
  locationTopClimate: LocationTopSignal | null;
  locationTopGeo: LocationTopSignal | null;
};

export function computeOntologyDetailSlice(
  assetId: string,
  asset: Assets.OsdkInstance,
  portfolio: Portfolio.OsdkInstance | null,
  alerts: Alerts.OsdkInstance[],
  weather: WeatherSignals.OsdkInstance[],
  climate: ClimateRiskUsCounty.OsdkInstance[],
  geo: GeopoliticalEventSignals.OsdkInstance[],
  recommendations: Recommendations.OsdkInstance[]
): OntologyDetailSlice {
  const alertsSafe = normalizeFoundryLinkedList<Alerts.OsdkInstance>(alerts);
  const weatherSafe =
    normalizeFoundryLinkedList<WeatherSignals.OsdkInstance>(weather);
  const climateSafe =
    normalizeFoundryLinkedList<ClimateRiskUsCounty.OsdkInstance>(climate);
  const geoSafe =
    normalizeFoundryLinkedList<GeopoliticalEventSignals.OsdkInstance>(geo);
  const recommendationsSafe =
    normalizeFoundryLinkedList<Recommendations.OsdkInstance>(recommendations);

  let ownership = asset.portfolioId
    ? `Portfolio ID: ${asset.portfolioId}`
    : "—";
  if (portfolio) {
    const bits = [portfolio.name, portfolio.owner, portfolio.familyName].filter(
      Boolean
    );
    if (bits.length) ownership = bits.join(" · ");
  }

  const valueUsd = asset.currentValue ?? 0;
  let pctOfBook: number | null = null;
  if (portfolio?.aum && asset.currentValue) {
    pctOfBook = (asset.currentValue / portfolio.aum) * 100;
  }

  const mergedTimeline = buildMergedAssetTimeline(
    alertsSafe,
    weatherSafe,
    climateSafe,
    geoSafe
  );

  let severity: RiskSeverity = "low";
  for (const ev of mergedTimeline) {
    severity = maxSeverity(severity, ev.severity);
  }

  let topRisk = asset.sector
    ? `Monitor ${asset.sector.toLowerCase()} exposure`
    : "Review linked alerts";

  if (alertsSafe.length) {
    const sorted = [...alertsSafe].sort((x, y) => {
      const sx = mapSeverity(x.severity);
      const sy = mapSeverity(y.severity);
      return rankSeverity(sy) - rankSeverity(sx);
    });
    const top = sorted[0];
    const head = top?.headline?.trim() || top?.alertType?.trim();
    if (head) topRisk = head;
  } else if (mergedTimeline.length > 0) {
    topRisk = mergedTimeline[0].title;
  }

  const radarFallback = buildRadar(
    asset.exposureScore ?? undefined,
    asset.liquidityBucket ?? undefined,
    weatherSafe,
    climateSafe,
    geoSafe
  );

  const lat = asset.latitude;
  const lng = asset.longitude;
  let locationNote: string | null = null;
  if (lat != null && lng != null) {
    locationNote = `Coordinates on file: ${lat.toFixed(4)}, ${lng.toFixed(4)}.`;
  }
  if (weatherSafe.length) {
    const w = weatherSafe[0];
    const extra = [w.hazardType, w.region, w.summary].filter(Boolean).join(" · ");
    locationNote = [locationNote, extra].filter(Boolean).join(" ");
  }

  const recommendationsVm = recommendationsSafe.map(recommendationToVm);

  const weatherVm: FoundrySignalRow[] = weatherSafe.map((w) => ({
    id: w.weatherSignalId,
    title: w.hazardType ?? w.summary ?? "Weather signal",
    subtitle: [w.region, w.forecastWindow].filter(Boolean).join(" · "),
  }));

  const climateVm: FoundrySignalRow[] = climateSafe.map((c) => ({
    id: c.climateRiskId,
    title: c.hazardType ?? c.county ?? "Climate risk",
    subtitle: [c.county, c.state, c.sourceProvider].filter(Boolean).join(" · "),
  }));

  const geoVm: FoundrySignalRow[] = geoSafe.map((g) => ({
    id: g.geoSignalId,
    title: g.eventClass ?? g.summary ?? "Geopolitical signal",
    subtitle: [g.country, g.lookbackWindow].filter(Boolean).join(" · "),
  }));

  const weatherMax = weatherSafe.reduce(
    (m, o) => Math.max(m, o.severityScore ?? 0),
    0
  );
  const climateMax = climateSafe.reduce(
    (m, o) => Math.max(m, o.riskIndexScore ?? 0),
    0
  );
  const geoMax = geoSafe.reduce((m, o) => Math.max(m, o.severityScore ?? 0), 0);
  const locationTopAlertBucket = alertBucketFromTimeline(
    mergedTimeline.map((e) => e.severity)
  );

  return {
    name: asset.name ?? assetId,
    assetType: asset.assetType ?? "—",
    valueUsd,
    pctOfBook,
    liquidityLabel: asset.liquidityBucket ?? "—",
    geography: (() => {
      if (asset.geography) return asset.geography;
      const fb = [asset.stateOrRegion, asset.country]
        .filter(Boolean)
        .join(", ");
      return fb || "—";
    })(),
    sector: asset.sector ?? "—",
    ownership,
    topRisk,
    severity,
    radarFallback,
    locationNote,
    alertsTimeline: mergedTimeline,
    recommendationsVm,
    weatherSignals: weatherVm,
    climateRisks: climateVm,
    geoSignals: geoVm,
    latitude: lat != null && lng != null ? Number(lat) : null,
    longitude: lat != null && lng != null ? Number(lng) : null,
    country: asset.country ?? null,
    locationWeatherMax: weatherMax,
    locationClimateMax: climateMax,
    locationGeoMax: geoMax,
    locationTopAlertBucket,
    locationTopWeather: pickTopWeather(weatherSafe),
    locationTopClimate: pickTopClimate(climateSafe),
    locationTopGeo: pickTopGeo(geoSafe),
  };
}

export function mockDetailSlice(assetId: string): OntologyDetailSlice {
  const mockRow = ASSETS.find((a) => a.id === assetId);
  if (!mockRow) {
    return {
      name: assetId,
      assetType: "—",
      valueUsd: 0,
      pctOfBook: null,
      liquidityLabel: "—",
      geography: "—",
      sector: "—",
      ownership: "—",
      topRisk: "—",
      severity: "low",
      radarFallback: [],
      locationNote: null,
      alertsTimeline: [],
      recommendationsVm: [],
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
    };
  }
  const d = getAssetDetail(mockRow);
  const mockTimeline = getTimelineForAsset(assetId);
  return {
    name: d.name,
    assetType: d.type,
    valueUsd: d.valueUsd,
    pctOfBook: d.pctOfBook,
    liquidityLabel: d.liquidity,
    geography: d.geography,
    sector: d.sector,
    ownership: d.ownership,
    topRisk: d.topRisk,
    severity: d.severity,
    radarFallback: d.radar,
    locationNote: d.locationNote,
    alertsTimeline: mockTimeline,
    recommendationsVm: d.actions.map((text, i) => ({
      id: `mock-act-${i}`,
      title: text,
      actionText: "",
    })),
    weatherSignals: [],
    climateRisks: [],
    geoSignals: [],
    latitude: null,
    longitude: null,
    country: null,
    locationWeatherMax: 0,
    locationClimateMax: 0,
    locationGeoMax: 0,
    locationTopAlertBucket: alertBucketFromTimeline(
      mockTimeline.map((e) => e.severity)
    ),
    locationTopWeather: null,
    locationTopClimate: null,
    locationTopGeo: null,
  };
}
