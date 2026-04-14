"use client";

import { createPublicOauthClient } from "@osdk/oauth";
import {
  getFoundryClientId,
  getFoundryRedirectUrl,
  getFoundryUrl,
} from "@/lib/foundry/config";

type OauthClient = ReturnType<typeof createPublicOauthClient>;

let oauthClient: OauthClient | null = null;

/**
 * Singleton browser OAuth client (PKCE public client). Safe to call after mount.
 */
export function getFoundryOAuthClient(): OauthClient {
  if (typeof window === "undefined") {
    throw new Error("Foundry OAuth is only available in the browser");
  }
  if (!oauthClient) {
    oauthClient = createPublicOauthClient(
      getFoundryClientId(),
      getFoundryUrl(),
      getFoundryRedirectUrl(),
      { useHistory: true }
    );
  }
  return oauthClient;
}

/** Start or complete OAuth (redirects to Foundry authorize when needed). */
export function signInWithFoundry(): Promise<void> {
  return getFoundryOAuthClient().signIn().then(() => undefined);
}

export function signOutFromFoundry(): Promise<void> {
  return getFoundryOAuthClient().signOut();
}
