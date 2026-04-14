"use client";

import { useEffect } from "react";
import {
  Circle,
  MapContainer,
  Marker,
  Pane,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { NormalizedLocationContext } from "@/lib/foundry/location-context";

/** Near-global / continental framing — strong contrast with final metro zoom. */
const INTRO_WIDE_ZOOM = 2.95;

let introAssetId: string | null = null;
const introCompletedKeys = new Set<string>();

function MapResizeFix() {
  const map = useMap();
  useEffect(() => {
    const id = window.setTimeout(() => {
      map.invalidateSize();
    }, 120);
    return () => window.clearTimeout(id);
  }, [map]);
  return null;
}

/** Final zoom: wider regional / metro context (stay farther out than city block). */
function zoomForContext(ctx: NormalizedLocationContext): number {
  if (ctx.locationRiskScore > 74) return 4.85;
  if (ctx.locationRiskScore > 54) return 5.25;
  return 5.65;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function IntroCamera({
  assetId,
  lat,
  lng,
  targetZoom,
}: {
  assetId: string;
  lat: number;
  lng: number;
  targetZoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    const center: L.LatLngExpression = [lat, lng];
    const runKey = `${lat.toFixed(5)}:${lng.toFixed(5)}:${targetZoom}`;

    if (introAssetId !== assetId) {
      introCompletedKeys.clear();
      introAssetId = assetId;
    }

    map.invalidateSize();
    const reduced = prefersReducedMotion();
    if (reduced) {
      map.setView(center, targetZoom, { animate: false });
      return;
    }

    if (introCompletedKeys.has(runKey)) {
      map.setView(center, targetZoom, { animate: false });
      return;
    }
    introCompletedKeys.add(runKey);

    map.setView(center, INTRO_WIDE_ZOOM, { animate: false });
    const flyId = window.setTimeout(() => {
      map.flyTo(center, targetZoom, {
        duration: 2.85,
        easeLinearity: 0.1,
      });
    }, 240);

    return () => {
      window.clearTimeout(flyId);
      introCompletedKeys.delete(runKey);
    };
  }, [assetId, lat, lng, map, targetZoom]);

  return null;
}

function buildPinIcon(
  color: string,
  pulse: boolean,
  riskLevel: NormalizedLocationContext["locationRiskLevel"]
): L.DivIcon {
  const levelClass = `asset-location-pin--risk-${riskLevel}`;
  return L.divIcon({
    className: "asset-location-pin-wrap",
    html: `<div class="asset-location-pin ${levelClass} ${pulse ? "asset-location-pin--pulse" : ""}" style="--pin-color:${color}" data-risk-level="${riskLevel}">
      <span class="asset-location-pin__ring"></span>
      <span class="asset-location-pin__outer"></span>
      <span class="asset-location-pin__core"></span>
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
}

export function AssetLocationMapInner({
  context: ctx,
}: {
  context: NormalizedLocationContext;
}) {
  const lat = ctx.latitude!;
  const lng = ctx.longitude!;
  const center: L.LatLngExpression = [lat, lng];
  const targetZoom = zoomForContext(ctx);
  const icon = buildPinIcon(
    ctx.mapMarkerColor,
    ctx.haloPulse,
    ctx.locationRiskLevel
  );
  const haloOuter = Math.round(ctx.haloRadiusMeters * 1.75);
  const haloInner = ctx.haloRadiusMeters;

  return (
    <div className="location-map-panel relative h-48 w-full overflow-hidden rounded-lg border border-border/60 bg-[#070b10] shadow-[inset_0_1px_0_hsl(168_45%_48%_/_0.06)]">
      <MapContainer
        center={center}
        zoom={INTRO_WIDE_ZOOM}
        className="z-0 h-full w-full [&_.leaflet-control-attribution]:!border-border/40 [&_.leaflet-control-attribution]:!bg-card/90 [&_.leaflet-control-attribution]:!text-[8px] [&_.leaflet-control-attribution]:!text-muted-foreground/80"
        scrollWheelZoom={false}
        zoomControl={false}
        attributionControl
        minZoom={2}
        maxZoom={13}
      >
        <MapResizeFix />
        <IntroCamera
          assetId={ctx.assetId}
          lat={lat}
          lng={lng}
          targetZoom={targetZoom}
        />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={20}
          className="location-map-basemap"
        />
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO labels</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={20}
          opacity={0.38}
        />
        <Pane name="risk-outer" style={{ zIndex: 430 }}>
          <Circle
            center={center}
            radius={haloOuter}
            pathOptions={{
              color: ctx.haloStrokeColor,
              fillColor: ctx.haloFillColor,
              fillOpacity: 0.06,
              opacity: 0.35,
              weight: 0.9,
              className: "location-risk-halo-soft",
            }}
          />
        </Pane>
        <Pane name="risk-inner" style={{ zIndex: 440 }}>
          <Circle
            center={center}
            radius={haloInner}
            pathOptions={{
              color: ctx.haloStrokeColor,
              fillColor: ctx.haloFillColor,
              fillOpacity: ctx.haloPulse ? 0.16 : 0.11,
              opacity: ctx.haloPulse ? 0.65 : 0.48,
              weight: 1,
              className: ctx.haloPulse
                ? "location-risk-halo-pulse"
                : "location-risk-halo-soft",
            }}
          />
        </Pane>
        <Marker position={center} icon={icon}>
          <Tooltip
            direction="top"
            offset={[0, -10]}
            opacity={1}
            className="!rounded-lg !border !border-accent/25 !bg-card/95 !px-3 !py-2 !text-[11px] !leading-snug !text-foreground !shadow-lg !backdrop-blur-sm"
          >
            <div className="max-w-[240px] space-y-1.5">
              <p className="font-medium leading-tight text-foreground">
                {ctx.assetName}
              </p>
              <p className="text-muted-foreground">{ctx.geography}</p>
              <p className="text-[10px] leading-snug text-foreground/90">
                {ctx.primaryLinkedSignalSummary}
              </p>
              <p className="text-[10px] leading-snug text-muted-foreground">
                {ctx.topAlertLabel}
              </p>
              <p className="border-t border-border/50 pt-1 text-[9px] uppercase tracking-wide text-muted-foreground">
                Location risk {ctx.locationRiskScore}/100 ·{" "}
                {ctx.locationRiskLevel.replace("-", " ")}
              </p>
            </div>
          </Tooltip>
        </Marker>
      </MapContainer>
    </div>
  );
}
