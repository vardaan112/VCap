"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getFoundryOAuthClient } from "@/lib/foundry/auth";
import {
  getMissingFoundryEnvVars,
  isFoundryConfigured,
} from "@/lib/foundry/config";
import { Button } from "@/components/ui/button";

export default function AuthCallbackPage() {
  const [status, setStatus] = useState<"working" | "done" | "error">("working");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isFoundryConfigured()) {
      setStatus("error");
      setMessage(
        `Missing: ${getMissingFoundryEnvVars().join(", ")}. Put them in vcap-web/.env.local and restart dev.`
      );
      return;
    }

    (async () => {
      try {
        const oauth = getFoundryOAuthClient();
        await oauth();
        setStatus("done");
      } catch (e) {
        setStatus("error");
        setMessage(e instanceof Error ? e.message : String(e));
      }
    })();
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-app-gradient px-4">
      <div className="max-w-md rounded-[var(--radius)] border border-border bg-card p-8 text-center shadow-card">
        {status === "working" && (
          <>
            <p className="text-sm text-foreground">Completing sign-in…</p>
            <p className="mt-2 text-xs text-muted-foreground">
              You will be redirected back to the app.
            </p>
          </>
        )}
        {status === "done" && (
          <>
            <p className="text-sm text-foreground">Signed in.</p>
            <p className="mt-2 text-xs text-muted-foreground">
              If you are not redirected automatically, continue to the app.
            </p>
            <Button className="mt-6" asChild>
              <Link href="/dashboard">Go to dashboard</Link>
            </Button>
          </>
        )}
        {status === "error" && (
          <>
            <p className="text-sm text-risk-high">Sign-in could not be completed.</p>
            {message && (
              <p className="mt-2 text-xs text-muted-foreground">{message}</p>
            )}
            <Button className="mt-6" variant="outline" asChild>
              <Link href="/dashboard">Back to dashboard</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
