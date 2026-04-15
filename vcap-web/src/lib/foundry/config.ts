import { $ontologyRid } from "@varnicap/sdk";

/**
 * Next.js only inlines NEXT_PUBLIC_* for static property access (e.g.
 * process.env.NEXT_PUBLIC_FOUNDRY_URL). Dynamic lookup process.env[name] stays
 * empty in the browser bundle — use explicit keys below everywhere this module
 * is used on the client.
 */

/** Foundry stack origin, e.g. https://varnacap.usw-3.palantirfoundry.com */
export function getFoundryUrl(): string {
  const url = process.env.NEXT_PUBLIC_FOUNDRY_URL?.trim();
  if (!url) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_FOUNDRY_URL");
  }
  return url.replace(/\/$/, "");
}

export function getFoundryClientId(): string {
  const v = process.env.NEXT_PUBLIC_FOUNDRY_CLIENT_ID?.trim();
  if (!v) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_FOUNDRY_CLIENT_ID");
  }
  return v;
}

export function getFoundryRedirectUrl(): string {
  const v = process.env.NEXT_PUBLIC_FOUNDRY_REDIRECT_URL?.trim();
  if (!v) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_FOUNDRY_REDIRECT_URL");
  }
  return v;
}

/**
 * Ontology RID for createClient. Uses NEXT_PUBLIC_FOUNDRY_ONTOLOGY_RID when it is a
 * valid ontology RID; otherwise falls back to the generated SDK ontology RID (application
 * RIDs in env will not work with createClient).
 */
export function getOntologyRid(): string {
  const fromEnv = process.env.NEXT_PUBLIC_FOUNDRY_ONTOLOGY_RID?.trim();
  if (fromEnv?.startsWith("ri.ontology.")) {
    return fromEnv;
  }
  return $ontologyRid;
}

/**
 * Optional AIP agent RID (`ri.aip-agents..agent.*`) from `NEXT_PUBLIC_AIP_AGENT_RID`.
 * Set in `.env.local` for client-side agent features; undefined when omitted.
 */
export function getAipAgentRid(): string | undefined {
  const v = process.env.NEXT_PUBLIC_AIP_AGENT_RID?.trim();
  return v || undefined;
}

/**
 * AIP Agents v2 create/continue/list session APIs are in preview; Foundry expects
 * `?preview=true` on those requests. Defaults to enabled; set
 * `NEXT_PUBLIC_AIP_AGENTS_PREVIEW=false` only if your stack no longer requires it.
 */
export function getAipAgentsPreviewQuery(): { preview: boolean } {
  const v = process.env.NEXT_PUBLIC_AIP_AGENTS_PREVIEW?.trim().toLowerCase();
  if (v === "false" || v === "0" || v === "no") {
    return { preview: false };
  }
  return { preview: true };
}

/**
 * Optional pinned agent version for `CreateSessionRequest.agentVersion` (string form).
 * Use when the agent has no published default or you must target a specific version.
 */
export function getOptionalAipAgentVersionString(): string | undefined {
  const v = process.env.NEXT_PUBLIC_AIP_AGENT_VERSION?.trim();
  return v || undefined;
}

/** Non-empty check (does not require ontology env — SDK fallback is used). */
export function getMissingFoundryEnvVars(): string[] {
  const missing: string[] = [];
  if (!process.env.NEXT_PUBLIC_FOUNDRY_URL?.trim()) {
    missing.push("NEXT_PUBLIC_FOUNDRY_URL");
  }
  if (!process.env.NEXT_PUBLIC_FOUNDRY_CLIENT_ID?.trim()) {
    missing.push("NEXT_PUBLIC_FOUNDRY_CLIENT_ID");
  }
  if (!process.env.NEXT_PUBLIC_FOUNDRY_REDIRECT_URL?.trim()) {
    missing.push("NEXT_PUBLIC_FOUNDRY_REDIRECT_URL");
  }
  return missing;
}

export function isFoundryConfigured(): boolean {
  return getMissingFoundryEnvVars().length === 0;
}

/** Same-origin path prefix; paired with `rewrites` in next.config.mjs */
export const FOUNDRY_BROWSER_PROXY_PREFIX = "/__foundry";

/**
 * When true, the browser OSDK client calls the Foundry stack origin directly (`NEXT_PUBLIC_FOUNDRY_URL`)
 * instead of the same-origin `/__foundry` rewrite.
 *
 * Use this if long-running AIP Agent calls (e.g. `blockingContinue`) return 500/HTML through the
 * Next.js dev proxy — you must allow your app origin in Foundry CORS for API requests (OAuth alone
 * is not enough for `fetch` from the browser).
 */
export function getFoundryOsdkUseDirectOrigin(): boolean {
  const v = process.env.NEXT_PUBLIC_FOUNDRY_OSDK_USE_DIRECT_ORIGIN?.trim().toLowerCase();
  return v === "true" || v === "1" || v === "yes";
}

/**
 * Base URL passed to OSDK `createClient` in the browser. Default: same-origin proxy
 * (`/__foundry`) so ontology requests avoid CORS. Set `NEXT_PUBLIC_FOUNDRY_OSDK_USE_DIRECT_ORIGIN=true`
 * to talk to the stack URL directly (requires CORS). OAuth (PKCE) still uses `getFoundryUrl()`.
 */
export function getFoundryOsdkBaseUrlForClient(): string {
  if (typeof window === "undefined") {
    return getFoundryUrl();
  }
  if (getFoundryOsdkUseDirectOrigin()) {
    return getFoundryUrl();
  }
  return `${window.location.origin}${FOUNDRY_BROWSER_PROXY_PREFIX}`;
}
