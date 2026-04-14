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
 * Base URL passed to OSDK `createClient` in the browser. Uses a same-origin proxy
 * so ontology requests are not blocked by Foundry CORS. OAuth (PKCE) still targets
 * `getFoundryUrl()` directly in `@osdk/oauth`.
 */
export function getFoundryOsdkBaseUrlForClient(): string {
  if (typeof window === "undefined") {
    return getFoundryUrl();
  }
  return `${window.location.origin}${FOUNDRY_BROWSER_PROXY_PREFIX}`;
}
