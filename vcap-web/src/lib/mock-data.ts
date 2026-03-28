export type AssetType =
  | "Public equity"
  | "Private equity"
  | "Real estate"
  | "Fixed income"
  | "Cash"
  | "Alternatives"
  | "Operating business";

export type RiskSeverity = "low" | "medium" | "high";
export type TimeHorizon = "near" | "mid" | "long";

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  valueUsd: number;
  pctOfBook: number;
  geography: string;
  sector: string;
  entity: string;
  liquidity: "T+0" | "T+2" | "T+30" | "T+90" | "Locked";
  topRisk: string;
  severity: RiskSeverity;
}

export interface DashboardAlert {
  id: string;
  title: string;
  severity: RiskSeverity;
  horizon: TimeHorizon;
  exposureUsd: number;
  summary: string;
  assetIds: string[];
}

export interface RiskFeedItem extends DashboardAlert {
  category: string;
  source: string;
  updatedAt: string;
}

export interface ScenarioCard {
  id: string;
  name: string;
  description: string;
  affectedUsd: number;
  assetCount: number;
}

export interface ReportItem {
  id: string;
  title: string;
  period: string;
  type: string;
}

export const PORTFOLIO_TOTAL = 428_650_000;
export const PORTFOLIO_CHANGE_PCT = 0.42;
export const PORTFOLIO_HEALTH = 78;

export const MACRO_PULSE = [
  { label: "UST 10Y", value: "4.28%", delta: "+0.06" },
  { label: "DXY", value: "103.4", delta: "-0.3" },
  { label: "VIX", value: "14.2", delta: "-0.8" },
  { label: "IG OAS", value: "98 bps", delta: "+2" },
  { label: "Fed funds implied", value: "4.35%", delta: "—" },
] as const;

export const ALLOCATION = [
  { name: "Public equity", value: 38, color: "hsl(210 45% 52%)" },
  { name: "Private equity", value: 22, color: "hsl(168 42% 42%)" },
  { name: "Real estate", value: 16, color: "hsl(43 48% 52%)" },
  { name: "Fixed income", value: 12, color: "hsl(265 35% 55%)" },
  { name: "Alternatives", value: 7, color: "hsl(12 55% 52%)" },
  { name: "Cash", value: 4, color: "hsl(220 12% 45%)" },
  { name: "Operating business", value: 1, color: "hsl(156 28% 42%)" },
] as const;

export const DASHBOARD_ALERTS: DashboardAlert[] = [
  {
    id: "al-1",
    title: "Gulf Coast storm track — property cluster",
    severity: "high",
    horizon: "near",
    exposureUsd: 42_000_000,
    summary:
      "Two industrial logistics assets sit inside the 48h cone. Wind and flood deductibles may cap recovery.",
    assetIds: ["ast-4", "ast-7"],
  },
  {
    id: "al-2",
    title: "Semiconductor supply — Asia exposure",
    severity: "medium",
    horizon: "mid",
    exposureUsd: 28_500_000,
    summary:
      "Listed sleeve overweight TSMC suppliers; tensions elevate margin compression risk over 2–4 quarters.",
    assetIds: ["ast-1", "ast-2"],
  },
  {
    id: "al-3",
    title: "EU fund marketing rule proposal",
    severity: "medium",
    horizon: "long",
    exposureUsd: 65_000_000,
    summary:
      "Draft language could restrict certain PE fund placements to EU LPs — monitor counsel memo by month-end.",
    assetIds: ["ast-3"],
  },
  {
    id: "al-4",
    title: "CRE refinancing wall (FY26)",
    severity: "low",
    horizon: "mid",
    exposureUsd: 18_200_000,
    summary:
      "Two office positions refinance in H2; rates lower than stress case but watch tenant rolls.",
    assetIds: ["ast-5"],
  },
];

export const WHAT_CHANGED_SUMMARY = {
  updatedAt: "Mar 28, 2026 · 06:12 ET",
  bullets: [
    "NAV +0.42% on the week — equities and PE marks balanced a modest rates backup.",
    "New high-priority alert: Gulf weather corridor overlaps 9.8% of book (logistics RE + ops linkages).",
    "Liquidity ladder unchanged; T+0 buffer remains above family policy minimum.",
    "Copilot flagged Southeast Asia supply-chain concentration in two public sleeves worth review this quarter.",
  ],
};

export const SHORT_TERM_RISKS = [
  {
    theme: "Weather / climate (near-term)",
    exposureUsd: 52_400_000,
    note: "Property + operating business overlap in Gulf and Southeast US.",
  },
  {
    theme: "Rates volatility",
    exposureUsd: 31_000_000,
    note: "Duration in IG book + refinancing windows in CRE sleeve.",
  },
  {
    theme: "Geopolitical (trade)",
    exposureUsd: 24_800_000,
    note: "Tech hardware supply chain; export control headlines.",
  },
];

export const LONG_TERM_RISKS = [
  {
    theme: "Regulatory (EU / marketing)",
    exposureUsd: 65_000_000,
    note: "PE fundraising and side-letter exposure across Fund VI entities.",
  },
  {
    theme: "Climate transition (energy tilt)",
    exposureUsd: 38_000_000,
    note: "Midstream + industrials; scenario path dependent on policy mix.",
  },
  {
    theme: "Concentration — single-name public",
    exposureUsd: 22_000_000,
    note: "Top 5 names = 14% of public sleeve; policy cap is 18%.",
  },
];

export const ASSETS: Asset[] = [
  {
    id: "ast-1",
    name: "Global Equity Alpha (SMA)",
    type: "Public equity",
    valueUsd: 98_200_000,
    pctOfBook: 22.9,
    geography: "Global",
    sector: "Multi-sector",
    entity: "Northlake Family Trust",
    liquidity: "T+2",
    topRisk: "Asia supply chain",
    severity: "medium",
  },
  {
    id: "ast-2",
    name: "NVIDIA Corp (NVDA)",
    type: "Public equity",
    valueUsd: 18_400_000,
    pctOfBook: 4.3,
    geography: "United States",
    sector: "Semiconductors",
    entity: "Northlake Family Trust",
    liquidity: "T+2",
    topRisk: "Export controls",
    severity: "medium",
  },
  {
    id: "ast-3",
    name: "Harborstone Capital Fund VI",
    type: "Private equity",
    valueUsd: 94_000_000,
    pctOfBook: 21.9,
    geography: "North America / EU",
    sector: "Multi-sector",
    entity: "Harborstone LP",
    liquidity: "Locked",
    topRisk: "EU marketing rules",
    severity: "medium",
  },
  {
    id: "ast-4",
    name: "Gulf Logistics Park I",
    type: "Real estate",
    valueUsd: 31_500_000,
    pctOfBook: 7.3,
    geography: "United States (Gulf)",
    sector: "Industrial",
    entity: "Crescent RE Holdings LLC",
    liquidity: "T+90",
    topRisk: "Hurricane / flood",
    severity: "high",
  },
  {
    id: "ast-5",
    name: "Mercantile Tower (Office)",
    type: "Real estate",
    valueUsd: 22_800_000,
    pctOfBook: 5.3,
    geography: "United States (Northeast)",
    sector: "Office CRE",
    entity: "Crescent RE Holdings LLC",
    liquidity: "T+90",
    topRisk: "Refinance / tenant",
    severity: "low",
  },
  {
    id: "ast-6",
    name: "Core IG Bond Ladder",
    type: "Fixed income",
    valueUsd: 51_400_000,
    pctOfBook: 12.0,
    geography: "United States",
    sector: "Investment grade",
    entity: "Northlake Family Trust",
    liquidity: "T+2",
    topRisk: "Rates duration",
    severity: "low",
  },
  {
    id: "ast-7",
    name: "Southeast Distribution Co. (OpCo)",
    type: "Operating business",
    valueUsd: 27_600_000,
    pctOfBook: 6.4,
    geography: "United States (Southeast)",
    sector: "Logistics",
    entity: "OpCo Holdings I",
    liquidity: "Locked",
    topRisk: "Weather disruption",
    severity: "high",
  },
  {
    id: "ast-8",
    name: "Infrastructure Income (Infra)",
    type: "Alternatives",
    valueUsd: 30_000_000,
    pctOfBook: 7.0,
    geography: "North America",
    sector: "Midstream / power",
    entity: "Northlake Family Trust",
    liquidity: "T+30",
    topRisk: "Policy / transition",
    severity: "medium",
  },
  {
    id: "ast-9",
    name: "Treasury & MMFs",
    type: "Cash",
    valueUsd: 17_150_000,
    pctOfBook: 4.0,
    geography: "United States",
    sector: "Cash",
    entity: "Northlake Family Trust",
    liquidity: "T+0",
    topRisk: "Reinvestment",
    severity: "low",
  },
  {
    id: "ast-10",
    name: "Art & collectibles (marked)",
    type: "Alternatives",
    valueUsd: 12_600_000,
    pctOfBook: 2.9,
    geography: "Global",
    sector: "Collectibles",
    entity: "Northlake Family Trust",
    liquidity: "T+90",
    topRisk: "Liquidity / valuation",
    severity: "low",
  },
];

export const RISK_FEED: RiskFeedItem[] = [
  {
    id: "rf-1",
    title: "Tropical system — Gulf Coast track revision",
    severity: "high",
    horizon: "near",
    exposureUsd: 42_000_000,
    summary:
      "Cone includes two book assets; surge risk elevated for Pad B per CAT model v3.",
    assetIds: ["ast-4", "ast-7"],
    category: "Weather",
    source: "NOAA + internal overlay",
    updatedAt: "12m ago",
  },
  {
    id: "rf-2",
    title: "Taiwan Strait shipping delays (container)",
    severity: "medium",
    horizon: "near",
    exposureUsd: 11_200_000,
    summary:
      "Spot rates up; hardware supply chain delay could hit margin for two listed names.",
    assetIds: ["ast-2"],
    category: "Geopolitical",
    source: "MarineTraffic + sell-side",
    updatedAt: "28m ago",
  },
  {
    id: "rf-3",
    title: "EU AIFMD marketing draft — comment window",
    severity: "medium",
    horizon: "long",
    exposureUsd: 65_000_000,
    summary:
      "Impacts Harborstone VI EU fundraising narrative; legal review scheduled.",
    assetIds: ["ast-3"],
    category: "Regulatory",
    source: "EU Official Journal (draft)",
    updatedAt: "3h ago",
  },
  {
    id: "rf-4",
    title: "Western US drought index — power spreads",
    severity: "low",
    horizon: "mid",
    exposureUsd: 8_400_000,
    summary:
      "Infra sleeve has modest western ISO exposure; watch peak pricing this summer.",
    assetIds: ["ast-8"],
    category: "Climate",
    source: "NOAA climate.gov",
    updatedAt: "5h ago",
  },
  {
    id: "rf-5",
    title: "IG credit — issuer on watchlist",
    severity: "low",
    horizon: "mid",
    exposureUsd: 3_100_000,
    summary: "Single-name downgrade watch; position size within policy.",
    assetIds: ["ast-6"],
    category: "Macro",
    source: "Moody's",
    updatedAt: "1d ago",
  },
];

export const SCENARIOS: ScenarioCard[] = [
  {
    id: "sc-1",
    name: "Rates +200 bps (12 months)",
    description: "Parallel shift; CRE refi stress + duration hit on IG ladder.",
    affectedUsd: 74_200_000,
    assetCount: 4,
  },
  {
    id: "sc-2",
    name: "Category 4 Gulf landfall",
    description: "Physical damage + BI lag for logistics cluster.",
    affectedUsd: 59_100_000,
    assetCount: 2,
  },
  {
    id: "sc-3",
    name: "Asia trade shock (semis)",
    description: "Export controls + container delays; hardware multiples compress.",
    affectedUsd: 31_800_000,
    assetCount: 3,
  },
];

export const CARE_ABOUT_NOW = {
  summary:
    "Prioritize Gulf weather overlap on industrial real estate and the Southeast OpCo — both share operational dependencies. Secondary focus: semiconductor supply headlines affecting NVDA and the global SMA sleeve. Long-horizon: EU marketing draft for PE fundraising — no immediate NAV impact but governance-heavy.",
  asOf: "Last 24h · mock feed",
};

export const REPORTS: ReportItem[] = [
  {
    id: "rp-1",
    title: "Quarterly Risk & Liquidity Summary",
    period: "Q1 2026",
    type: "PDF",
  },
  {
    id: "rp-2",
    title: "Concentration & HHI Analysis",
    period: "Rolling 12M",
    type: "PDF",
  },
  {
    id: "rp-3",
    title: "Climate & Physical Risk Screen",
    period: "Mar 2026",
    type: "PDF",
  },
  {
    id: "rp-4",
    title: "Scenario Library — Family IPS",
    period: "Updated Mar 18",
    type: "Deck",
  },
];

export const COPILOT_SUGGESTED = [
  "Which assets are most exposed to hurricane risk?",
  "What could Southeast Asia instability affect in my book?",
  "What should I review this quarter?",
  "Summarize liquidity vs policy minimums.",
] as const;