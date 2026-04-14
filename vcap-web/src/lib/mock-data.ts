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
  liquidity: "T+0" | "T+2" | "T+3" | "T+30" | "T+90" | "Locked";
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

/** Sum of `ASSETS` / Foundry `assets.csv` `currentValue` (single book aggregate for UI). */
export const PORTFOLIO_TOTAL = 240_200_000;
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
      "Logistics park and coastal multifamily sit inside the 48h cone. Wind and flood deductibles may cap recovery.",
    assetIds: ["AST-001", "AST-002"],
  },
  {
    id: "al-2",
    title: "Semiconductor supply — Asia exposure",
    severity: "medium",
    horizon: "mid",
    exposureUsd: 28_500_000,
    summary:
      "BluePeak and data-center fund sleeve correlate to Asia foundry and power loads; tensions elevate margin risk over 2–4 quarters.",
    assetIds: ["AST-003", "AST-010"],
  },
  {
    id: "al-3",
    title: "EU fund marketing rule proposal",
    severity: "medium",
    horizon: "long",
    exposureUsd: 65_000_000,
    summary:
      "Draft language could restrict certain PE fund placements to EU LPs — monitor counsel memo by month-end.",
    assetIds: ["AST-005"],
  },
  {
    id: "al-4",
    title: "CRE refinancing wall (FY26)",
    severity: "low",
    horizon: "mid",
    exposureUsd: 18_200_000,
    summary:
      "Multifamily and data-center sleeves refinance in H2; rates lower than stress case but watch tenant rolls.",
    assetIds: ["AST-002", "AST-010"],
  },
];

export const WHAT_CHANGED_SUMMARY = {
  updatedAt: "Mar 28, 2026 · 06:12 ET",
  bullets: [
    "NAV +0.42% on the week — equities and PE marks balanced a modest rates backup.",
    "New high-priority alert: Gulf weather corridor overlaps logistics park and coastal multifamily sleeve.",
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

/**
 * Mirrors `family_office_ontology_dataset_pack/assets.csv` — `id` is the Foundry `assetId`
 * (OSDK `fetchOneWithErrors` primary key).
 */
export const ASSETS: Asset[] = [
  {
    id: "AST-001",
    name: "Gulf Coast Logistics Park",
    type: "Real estate",
    valueUsd: 42_000_000,
    pctOfBook: 17.5,
    geography: "Houston, Texas, USA",
    sector: "Industrial",
    entity: "North Star Family Office (PF-001)",
    liquidity: "Locked",
    topRisk: "Hurricane / flood surge",
    severity: "high",
  },
  {
    id: "AST-002",
    name: "Bayview Multifamily Portfolio",
    type: "Real estate",
    valueUsd: 36_500_000,
    pctOfBook: 15.2,
    geography: "Miami, Florida, USA",
    sector: "Residential",
    entity: "North Star Family Office (PF-001)",
    liquidity: "Locked",
    topRisk: "Wind / insurance renewal",
    severity: "high",
  },
  {
    id: "AST-003",
    name: "BluePeak Semiconductors",
    type: "Private equity",
    valueUsd: 28_000_000,
    pctOfBook: 11.7,
    geography: "Hsinchu, Taiwan",
    sector: "Semiconductors",
    entity: "North Star Family Office (PF-001)",
    liquidity: "Locked",
    topRisk: "Export controls / fab concentration",
    severity: "medium",
  },
  {
    id: "AST-004",
    name: "Apex Grid Storage Holdings",
    type: "Operating business",
    valueUsd: 22_000_000,
    pctOfBook: 9.2,
    geography: "Phoenix, Arizona, USA",
    sector: "Energy Storage",
    entity: "Legacy Growth Sleeve (PF-002)",
    liquidity: "Locked",
    topRisk: "Power market / interconnection",
    severity: "medium",
  },
  {
    id: "AST-005",
    name: "Southeast Asia Consumer Fund",
    type: "Private equity",
    valueUsd: 17_500_000,
    pctOfBook: 7.3,
    geography: "Singapore",
    sector: "Consumer",
    entity: "Legacy Growth Sleeve (PF-002)",
    liquidity: "Locked",
    topRisk: "Regulatory / FX",
    severity: "medium",
  },
  {
    id: "AST-006",
    name: "NorthBridge Treasury Ladder",
    type: "Fixed income",
    valueUsd: 31_000_000,
    pctOfBook: 12.9,
    geography: "United States",
    sector: "Government Bonds",
    entity: "Legacy Growth Sleeve (PF-002)",
    liquidity: "T+3",
    topRisk: "Reinvestment / path of rates",
    severity: "low",
  },
  {
    id: "AST-007",
    name: "Sierra Water Rights Partnership",
    type: "Alternatives",
    valueUsd: 12_800_000,
    pctOfBook: 5.3,
    geography: "Fresno County, California, USA",
    sector: "Water",
    entity: "Real Assets and Income (PF-003)",
    liquidity: "Locked",
    topRisk: "Drought / water law",
    severity: "medium",
  },
  {
    id: "AST-008",
    name: "Atlantic Wind Infrastructure REIT",
    type: "Public equity",
    valueUsd: 9_400_000,
    pctOfBook: 3.9,
    geography: "New York, New York, USA",
    sector: "Renewable Infrastructure",
    entity: "Real Assets and Income (PF-003)",
    liquidity: "T+2",
    topRisk: "Policy / offtake",
    severity: "low",
  },
  {
    id: "AST-009",
    name: "Harbor Municipal Bond Basket",
    type: "Fixed income",
    valueUsd: 21_400_000,
    pctOfBook: 8.9,
    geography: "Florida Coastal Counties, USA",
    sector: "Municipal Bonds",
    entity: "Real Assets and Income (PF-003)",
    liquidity: "T+2",
    topRisk: "Rates / credit spreads",
    severity: "low",
  },
  {
    id: "AST-010",
    name: "Pacific Data Centers Fund",
    type: "Private equity",
    valueUsd: 19_600_000,
    pctOfBook: 8.2,
    geography: "Tokyo, Japan",
    sector: "Digital Infrastructure",
    entity: "North Star Family Office (PF-001)",
    liquidity: "Locked",
    topRisk: "Power cost / AI load growth",
    severity: "medium",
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
      "Cone includes Gulf logistics park and coastal multifamily; surge risk elevated per CAT model v3.",
    assetIds: ["AST-001", "AST-002"],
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
      "Spot rates up; hardware supply chain delay could hit BluePeak and data-center power assumptions.",
    assetIds: ["AST-003", "AST-010"],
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
      "Impacts Southeast Asia Consumer Fund EU LP narrative; legal review scheduled.",
    assetIds: ["AST-005"],
    category: "Regulatory",
    source: "EU Official Journal (draft)",
    updatedAt: "3h ago",
  },
  {
    id: "rf-4",
    title: "Western US drought index — water & power spreads",
    severity: "low",
    horizon: "mid",
    exposureUsd: 8_400_000,
    summary:
      "Sierra Water rights and grid storage sleeves exposed to western hydro and ISO pricing.",
    assetIds: ["AST-007", "AST-004"],
    category: "Climate",
    source: "NOAA climate.gov",
    updatedAt: "5h ago",
  },
  {
    id: "rf-5",
    title: "Muni curve — cheapening in long end schedules",
    severity: "low",
    horizon: "mid",
    exposureUsd: 3_100_000,
    summary: "Harbor muni ladder marginally long duration vs policy benchmark.",
    assetIds: ["AST-009"],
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
    "Prioritize Gulf weather overlap on Gulf Coast Logistics Park and Bayview Multifamily. Secondary: semiconductor headlines around BluePeak and power AI loads for Pacific Data Centers. Long-horizon: EU marketing draft affecting Southeast Asia Consumer Fund — governance-heavy.",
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