"use client";

import { createClient, type Client } from "@osdk/client";
import { getFoundryOAuthClient } from "@/lib/foundry/auth";
import { getFoundryOsdkBaseUrlForClient, getOntologyRid } from "@/lib/foundry/config";
import { clearFoundryResponseCaches } from "@/lib/foundry/response-cache";

let client: Client | null = null;

/**
 * Lazily creates the OSDK client with the public OAuth token provider.
 * Browser-only.
 */
export function getFoundryClient(): Client {
  if (typeof window === "undefined") {
    throw new Error("Foundry client is only available in the browser");
  }
  if (!client) {
    const tokenProvider = getFoundryOAuthClient();
    client = createClient(
      getFoundryOsdkBaseUrlForClient(),
      getOntologyRid(),
      tokenProvider
    );
  }
  return client;
}

/** Clear singleton (e.g. after sign-out if you recreate the client). */
export function resetFoundryClient(): void {
  clearFoundryResponseCaches();
  client = null;
}
