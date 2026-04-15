"use client";

import { useId, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { GeographicHotspot, HeatIntensity } from "@/lib/geographic-heat-map";
import { cn } from "@/lib/utils";

const VIEW_W = 1000;
const VIEW_H = 500;

function project(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * VIEW_W;
  const y = ((90 - lat) / 180) * VIEW_H;
  return { x, y };
}

function intensityRank(i: HeatIntensity): number {
  return i === "high" ? 2 : i === "medium" ? 1 : 0;
}

function bloomScale(intensity: HeatIntensity, assetCount: number): number {
  const m = Math.min(1.28, 0.82 + assetCount * 0.065);
  const tier = intensity === "high" ? 1.12 : intensity === "medium" ? 1 : 0.88;
  return m * tier;
}

function hotspotColors(intensity: HeatIntensity): {
  bloom: string;
  mid: string;
  core: string;
  ring: string;
} {
  switch (intensity) {
    case "high":
      return {
        bloom: "hsla(178, 72%, 48%, 0.38)",
        mid: "hsla(186, 65%, 52%, 0.32)",
        core: "hsla(190, 85%, 72%, 0.95)",
        ring: "hsla(188, 70%, 58%, 0.55)",
      };
    case "medium":
      return {
        bloom: "hsla(195, 58%, 46%, 0.28)",
        mid: "hsla(200, 52%, 48%, 0.24)",
        core: "hsla(198, 62%, 68%, 0.88)",
        ring: "hsla(198, 48%, 52%, 0.42)",
      };
    default:
      return {
        bloom: "hsla(205, 45%, 42%, 0.2)",
        mid: "hsla(208, 42%, 44%, 0.18)",
        core: "hsla(210, 48%, 62%, 0.75)",
        ring: "hsla(210, 38%, 48%, 0.35)",
      };
  }
}

const CATEGORY_LABEL: Record<GeographicHotspot["category"], string> = {
  weather: "Weather / hazard",
  climate: "Climate stress",
  geopolitical: "Geopolitical",
  composite: "Composite",
};

type Props = {
  hotspots: GeographicHotspot[];
  loading?: boolean;
  source: "portfolio" | "showcase" | "blended";
};

export function GeographicHeatMap({ hotspots, loading, source }: Props) {
  const baseId = useId().replace(/:/g, "");
  const [hovered, setHovered] = useState<GeographicHotspot | null>(null);

  const tooltipPos = useMemo(() => {
    if (!hovered) return null;
    const p = project(hovered.latitude, hovered.longitude);
    return {
      left: `${Math.min(92, Math.max(8, (p.x / VIEW_W) * 100))}%`,
      top: `${Math.min(78, Math.max(14, (p.y / VIEW_H) * 100))}%`,
    };
  }, [hovered]);

  const sorted = useMemo(() => {
    return [...hotspots].sort((a, b) => intensityRank(a.intensity) - intensityRank(b.intensity));
  }, [hotspots]);

  const projected = useMemo(() => {
    return sorted.map((h) => ({
      hotspot: h,
      ...project(h.latitude, h.longitude),
    }));
  }, [sorted]);

  const sourceCopy =
    source === "portfolio"
      ? "Live aggregation"
      : source === "blended"
        ? "Portfolio + reference"
        : "Reference regions";

  if (loading) {
    return (
      <div
        className="relative h-[min(22rem,48vh)] min-h-[280px] w-full overflow-hidden rounded-2xl border border-cyan-950/40 bg-[#03060c] shadow-[inset_0_1px_0_hsl(185_40%_52%_/_0.06),0_20px_50px_-18px_rgba(0,0,0,0.55)]"
        role="status"
        aria-busy="true"
        aria-label="Loading geographic risk surface"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_38%,hsl(195_35%_18%/0.35),transparent_62%)]" />
        <div className="absolute inset-0 opacity-[0.14] map-placeholder-grid" />
        <div className="geo-heat-surface-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/[0.04] to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
          <div className="h-2 w-40 animate-pulse rounded-full bg-cyan-950/80" />
          <div className="h-2 w-24 animate-pulse rounded-full bg-cyan-950/60" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="group/surface relative h-[min(22rem,48vh)] min-h-[280px] w-full overflow-hidden rounded-2xl border border-cyan-950/45 bg-[#02050a] shadow-[inset_0_1px_0_hsl(185_42%_52%_/_0.07),0_24px_56px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/[0.04]"
      role="img"
      aria-label="Geographic risk concentration map"
    >
      {/* Ambient depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_95%_70%_at_50%_42%,hsl(195_32%_14%/0.5),transparent_68%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050c14]/90 via-transparent to-[#020408]/95" />
      <div className="geo-heat-surface-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/[0.045] to-transparent opacity-70" />

      <svg
        className="relative z-[1] h-full w-full select-none"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id={`${baseId}-soft`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.9 0"
              result="soft"
            />
            <feMerge>
              <feMergeNode in="soft" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={`${baseId}-glow`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="22" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
            </feMerge>
          </filter>
          <linearGradient id={`${baseId}-ocean`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(215 42% 9%)" />
            <stop offset="45%" stopColor="hsl(210 38% 7%)" />
            <stop offset="100%" stopColor="hsl(220 44% 5%)" />
          </linearGradient>
        </defs>

        <rect width={VIEW_W} height={VIEW_H} fill={`url(#${baseId}-ocean)`} />

        {/* Datum grid — institutional chart feel */}
        <g opacity={0.085} stroke="hsl(190 35% 52%)" strokeWidth={0.6}>
          {[-150, -90, -30, 30, 90, 150].map((lon) => {
            const x = ((lon + 180) / 360) * VIEW_W;
            return <line key={`m${lon}`} x1={x} y1={0} x2={x} y2={VIEW_H} />;
          })}
          {[-60, 0, 60].map((lat) => {
            const y = ((90 - lat) / 180) * VIEW_H;
            return <line key={`p${lat}`} x1={0} y1={y} x2={VIEW_W} y2={y} />;
          })}
        </g>

        {/* Soft parallels */}
        <g opacity={0.05} stroke="hsl(195 30% 55%)" strokeWidth={0.45}>
          <line x1={0} y1={VIEW_H * 0.35} x2={VIEW_W} y2={VIEW_H * 0.35} />
          <line x1={0} y1={VIEW_H * 0.65} x2={VIEW_W} y2={VIEW_H * 0.65} />
        </g>

        {projected.map(({ hotspot, x, y }) => {
          const scale = bloomScale(hotspot.intensity, hotspot.assetCount);
          const c = hotspotColors(hotspot.intensity);
          const rx1 = 52 * scale;
          const ry1 = 36 * scale;
          const rx2 = 28 * scale;
          const ry2 = 19 * scale;
          const pulse = hotspot.intensity === "high";
          return (
            <g
              key={hotspot.id}
              transform={`translate(${x}, ${y})`}
              style={{ cursor: "default" }}
              onMouseEnter={() => setHovered(hotspot)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Outer bloom */}
              <ellipse
                className={cn(pulse && "geo-heat-hotspot-bloom")}
                cx={0}
                cy={0}
                rx={rx1}
                ry={ry1}
                fill={c.bloom}
                filter={`url(#${baseId}-glow)`}
                opacity={0.55}
              />
              <ellipse cx={0} cy={0} rx={rx1 * 0.72} ry={ry1 * 0.72} fill={c.mid} opacity={0.35} />
              <ellipse
                cx={0}
                cy={0}
                rx={rx2}
                ry={ry2}
                fill={c.mid}
                opacity={0.42}
                filter={`url(#${baseId}-soft)`}
              />
              {/* Core */}
              <circle r={4.2 * scale} fill={c.core} opacity={0.95} />
              <circle r={6.5 * scale} fill="none" stroke={c.ring} strokeWidth={0.85} opacity={0.65} />
              {/* Hit target */}
              <circle r={Math.max(rx1, 48)} fill="transparent" />
            </g>
          );
        })}
      </svg>

      {/* Integrated annotation strip */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] flex justify-between gap-3 bg-gradient-to-b from-[#030810]/95 via-[#030810]/40 to-transparent px-4 pb-10 pt-3">
        <p className="max-w-[min(100%,28rem)] text-[10px] font-medium uppercase tracking-[0.16em] text-cyan-100/75">
          Active regions
        </p>
        <span className="rounded-full border border-cyan-500/20 bg-cyan-950/55 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-cyan-100/85 backdrop-blur-sm">
          {sourceCopy}
        </span>
      </div>

      {/* Region chips */}
      <div className="pointer-events-none absolute bottom-[3.25rem] left-3 right-3 z-[2] flex flex-wrap gap-1.5">
        {sorted.slice(0, 7).map((h) => (
          <span
            key={`chip-${h.id}`}
            className="rounded-full border border-cyan-400/15 bg-[#041018]/85 px-2.5 py-1 text-[10px] font-medium tracking-wide text-cyan-50/90 shadow-[0_0_24px_-8px_hsl(185_60%_45%/0.35)] backdrop-blur-md"
          >
            {h.label}
          </span>
        ))}
      </div>

      {/* Legend */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[3] border-t border-cyan-950/50 bg-gradient-to-t from-[#02050a] via-[#02050a]/98 to-transparent px-4 pb-3 pt-6">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground/90">
              Concentration intensity
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {(
                [
                  ["low", "Low"],
                  ["medium", "Medium"],
                  ["high", "High"],
                ] as const
              ).map(([tier, label]) => {
                const col = hotspotColors(tier);
                return (
                  <div key={tier} className="flex items-center gap-2">
                    <span
                      className="h-2 w-10 rounded-full shadow-[0_0_16px_-2px_hsl(185_55%_48%/0.35)]"
                      style={{
                        background: `linear-gradient(90deg, ${col.bloom}, ${col.mid}, ${col.core})`,
                      }}
                    />
                    <span className="text-[11px] text-cyan-100/80">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="max-w-md text-right text-[10px] leading-relaxed text-muted-foreground/85">
            Cool-toned surface shows where portfolio-linked alerts cluster by geography. Brighter cores
            indicate higher aggregated severity.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {hovered ? (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute z-[4] max-w-[min(100%,17rem)] rounded-xl border border-cyan-500/25 bg-[#050c14]/95 px-3 py-2.5 text-left shadow-[0_16px_40px_-12px_rgba(0,0,0,0.75)] backdrop-blur-md"
            style={
              tooltipPos
                ? {
                    left: tooltipPos.left,
                    top: tooltipPos.top,
                    transform: "translate(-50%, -118%)",
                  }
                : undefined
            }
          >
            <p className="text-xs font-semibold tracking-tight text-cyan-50">{hovered.label}</p>
            <p className="mt-0.5 text-[10px] text-cyan-200/70">{CATEGORY_LABEL[hovered.category]}</p>
            <p className="mt-2 text-[11px] leading-snug text-muted-foreground">{hovered.summary}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-border/40 pt-2 text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground/90">
              <span>{hovered.intensity} intensity</span>
              <span className="text-border">·</span>
              <span>
                {hovered.assetCount === 1 ? "1 linked position" : `${hovered.assetCount} linked positions`}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
