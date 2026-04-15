import type { HeatIntensity } from "@/lib/geographic-heat-map";

/**
 * Shared semantic risk colors for map hotspots and location markers (dark UI).
 * Low = calm green, medium = amber, high = red — consistent across portfolio views.
 */

export type RiskUiBand = "low" | "medium" | "high";

export function heatIntensityToBand(i: HeatIntensity): RiskUiBand {
  return i;
}

/** Collapse four location tiers into three visual bands (green / amber / red). */
export function locationRiskLevelToBand(
  level: "low" | "medium-low" | "medium-high" | "high"
): RiskUiBand {
  if (level === "low") return "low";
  if (level === "high") return "high";
  return "medium";
}

/** SVG / canvas bloom layers for geographic heat map hotspots. */
export function riskBandBloomColors(band: RiskUiBand): {
  bloom: string;
  mid: string;
  core: string;
  ring: string;
} {
  switch (band) {
    case "high":
      return {
        bloom: "hsla(0, 72%, 48%, 0.42)",
        mid: "hsla(2, 68%, 42%, 0.34)",
        core: "hsla(4, 85%, 72%, 0.95)",
        ring: "hsla(0, 70%, 58%, 0.62)",
      };
    case "medium":
      return {
        bloom: "hsla(38, 78%, 48%, 0.36)",
        mid: "hsla(32, 72%, 44%, 0.3)",
        core: "hsla(45, 96%, 68%, 0.92)",
        ring: "hsla(38, 82%, 55%, 0.58)",
      };
    default:
      return {
        bloom: "hsla(152, 48%, 38%, 0.32)",
        mid: "hsla(150, 42%, 34%, 0.26)",
        core: "hsla(158, 62%, 62%, 0.88)",
        ring: "hsla(152, 55%, 48%, 0.5)",
      };
  }
}

export function riskBandBloomColorsFromHeatIntensity(i: HeatIntensity) {
  return riskBandBloomColors(heatIntensityToBand(i));
}

/** Leaflet marker + halo (hex) for asset location map — driven by normalized context. */
export function markerHaloPaletteForLocationLevel(
  level: "low" | "medium-low" | "medium-high" | "high"
): {
  marker: string;
  haloFill: string;
  haloStroke: string;
} {
  const band = locationRiskLevelToBand(level);
  switch (band) {
    case "high":
      return {
        marker: "#f87171",
        haloFill: "#450a0a",
        haloStroke: "#fca5a5",
      };
    case "medium":
      return {
        marker: "#fbbf24",
        haloFill: "#422006",
        haloStroke: "#fde68a",
      };
    default:
      return {
        marker: "#34d399",
        haloFill: "#052e16",
        haloStroke: "#6ee7b7",
      };
  }
}
