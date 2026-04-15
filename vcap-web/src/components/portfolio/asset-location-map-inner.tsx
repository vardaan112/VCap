"use client";

import { useEffect, useRef } from "react";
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

/** Opening frame: wide regional / continental context before fly-in. */
const INTRO_WIDE_ZOOM = 2.35;

function MapResizeFix() {
  const map = useMap();
  useEffect(() => {
    const t1 = window.setTimeout(() => map.invalidateSize(), 120);
    /** After cinematic flyTo (~3.15s), Leaflet sometimes needs a second invalidate. */
    const t2 = window.setTimeout(() => map.invalidateSize(), 3600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [map]);
  return null;
}

/** Final zoom: metro / regional context (institutional framing, not street-level). */
function zoomForContext(ctx: NormalizedLocationContext): number {
  if (ctx.locationRiskScore > 74) return 4.25;
  if (ctx.locationRiskScore > 54) return 4.65;
  return 5.05;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function IntroCamera({
  lat,
  lng,
  targetZoom,
}: {
  lat: number;
  lng: number;
  targetZoom: number;
}) {
  const map = useMap();
  /** One cinematic pass per component mount (page load / navigation). */
  const introPlayedRef = useRef(false);

  useEffect(() => {
    const center: L.LatLngExpression = [lat, lng];
    map.invalidateSize();
    const reduced = prefersReducedMotion();
    if (reduced) {
      map.setView(center, targetZoom, { animate: false });
      return;
    }

    if (introPlayedRef.current) {
      map.setView(center, targetZoom, { animate: false });
      return;
    }
    introPlayedRef.current = true;

    map.setView(center, INTRO_WIDE_ZOOM, { animate: false });
    const flyId = window.setTimeout(() => {
      map.flyTo(center, targetZoom, {
        duration: 3.15,
        easeLinearity: 0.18,
      });
    }, 320);

    return () => {
      window.clearTimeout(flyId);
    };
  }, [lat, lng, map, targetZoom]);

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
      <span class="asset-location-pin__beacon" aria-hidden="true"></span>
      <span class="asset-location-pin__ring"></span>
      <span class="asset-location-pin__outer"></span>
      <span class="asset-location-pin__core"></span>
    </div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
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
    <div
      data-vcap-asset-location-map
      className="location-map-panel location-map-panel--cinematic relative w-full overflow-hidden rounded-xl border border-border/50 bg-[#05080d] shadow-[inset_0_1px_0_hsl(168_42%_52%_/_0.07),0_18px_48px_-12px_rgba(0,0,0,0.55)] ring-1 ring-white/[0.04]"
    >
      <MapContainer
        center={center}
        zoom={INTRO_WIDE_ZOOM}
        className="location-map-leaflet z-0 w-full [&_.leaflet-control-attribution]:!border-border/40 [&_.leaflet-control-attribution]:!bg-card/90 [&_.leaflet-control-attribution]:!text-[8px] [&_.leaflet-control-attribution]:!text-muted-foreground/80"
        scrollWheelZoom={false}
        zoomControl={false}
        attributionControl
        minZoom={2}
        maxZoom={13}
      >
        <MapResizeFix />
        <IntroCamera lat={lat} lng={lng} targetZoom={targetZoom} />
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
            offset={[0, -12]}
            opacity={1}
            className="!rounded-lg !border !border-accent/30 !bg-card/96 !px-3.5 !py-2.5 !text-[11px] !leading-snug !text-foreground !shadow-[0_12px_40px_-8px_rgba(0,0,0,0.65)] !backdrop-blur-md"
          >
            <div className="max-w-[248px] space-y-1.5">
              <p className="font-medium leading-tight tracking-tight text-foreground">
                {ctx.assetName}
              </p>
              <p className="text-[11px] text-muted-foreground">{ctx.geography}</p>
              <p className="text-[10px] leading-snug text-foreground/92">
                {ctx.primaryLinkedSignalSummary}
              </p>
              <p className="text-[10px] leading-snug text-muted-foreground">
                {ctx.topAlertLabel}
              </p>
              <p className="border-t border-border/45 pt-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground/95">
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
