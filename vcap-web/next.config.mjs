import nextEnv from "@next/env";
import path from "path";
import { fileURLToPath } from "url";

const { loadEnvConfig } = nextEnv;
const appDir = path.dirname(fileURLToPath(import.meta.url));
// Load .env.local from this app folder even if `npm run dev` was started elsewhere.
loadEnvConfig(appDir);

const foundryOrigin = process.env.NEXT_PUBLIC_FOUNDRY_URL?.replace(/\/$/, "") ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@varnicap/sdk",
    "@osdk/client",
    "@osdk/oauth",
    "@osdk/foundry",
    "@osdk/foundry.aipagents",
  ],
  /**
   * Proxy OSDK / ontology API calls through this app so the browser only talks to
   * same-origin URLs (avoids CORS on direct Foundry fetches). OAuth still uses
   * the real stack URL in @osdk/oauth — only createClient uses the proxy base.
   */
  async redirects() {
    return [{ source: "/", destination: "/dashboard", permanent: false }];
  },
  async rewrites() {
    if (!foundryOrigin) return [];
    return [
      {
        source: "/__foundry/:path*",
        destination: `${foundryOrigin}/:path*`,
      },
    ];
  },
};

export default nextConfig;
