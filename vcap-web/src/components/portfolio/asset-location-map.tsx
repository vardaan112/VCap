"use client";

import "./asset-location-map.css";
import dynamic from "next/dynamic";
import { Component, type ErrorInfo, type ReactNode } from "react";
import type { NormalizedLocationContext } from "@/lib/foundry/location-context";

const AssetLocationMapInner = dynamic(
  () =>
    import("./asset-location-map-inner").then((m) => m.AssetLocationMapInner),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-48 overflow-hidden rounded-lg border border-border/60 bg-[#070b10] shadow-[inset_0_1px_0_hsl(168_45%_48%_/_0.05)]">
        <div className="absolute inset-0 location-map-skeleton-shimmer" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(168_35%_45%_/_0.08),transparent_58%)]" />
        <div className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20 bg-card/35 shadow-[0_0_24px_hsl(190_60%_50%_/_0.12)]" />
        <div className="absolute inset-x-0 bottom-4 mx-auto w-32 rounded-full border border-border/45 bg-card/55 px-2 py-1 text-center text-[10px] text-muted-foreground/90">
          Loading intelligence map
        </div>
      </div>
    ),
  }
);

type Props = { context: NormalizedLocationContext };

type BoundaryState = { failed: boolean };

export class AssetLocationMapErrorBoundary extends Component<
  Props & { fallback: ReactNode },
  BoundaryState
> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("AssetLocationMap:", error.message, info.componentStack);
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback;
    }
    return <AssetLocationMapInner context={this.props.context} />;
  }
}

export function AssetLocationMap({
  context,
  mapKey,
}: Props & { mapKey: string }) {
  const fallback = (
    <div className="flex h-48 flex-col items-center justify-center gap-2 rounded-lg border border-border/70 bg-muted/15 px-4 text-center">
      <p className="text-xs text-muted-foreground">
        Map could not be displayed. Geography and linked signals below remain
        available.
      </p>
    </div>
  );

  return (
    <AssetLocationMapErrorBoundary
      key={mapKey}
      context={context}
      fallback={fallback}
    />
  );
}
