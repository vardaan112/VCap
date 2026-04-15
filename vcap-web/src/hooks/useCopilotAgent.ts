"use client";

import { useCallback, useEffect, useRef, useState, type MutableRefObject } from "react";
import {
  continueAgentSessionBlocking,
  createAgentSession,
  mergeCopilotParameterInputs,
  type CopilotPageContext,
} from "@/lib/foundry/agent";
import { isFoundryConfigured } from "@/lib/foundry/config";
import { PalantirApiError } from "@osdk/shared.net.errors";
import type { SessionExchangeResult } from "@osdk/foundry.aipagents";

/** Foundry already retried internally; one extra client retry after backoff sometimes succeeds. */
const BLOCKING_CONTINUE_ATTEMPTS = 2;
const BLOCKING_CONTINUE_RETRY_DELAY_MS = 3500;

function shouldClientRetryBlockingContinue(err: unknown): boolean {
  return err instanceof PalantirApiError && err.errorName === "RetryAttemptsExceeded";
}

function formatCopilotFoundryError(err: unknown): string {
  if (err instanceof PalantirApiError) {
    if (err.errorName === "RetryAttemptsExceeded") {
      return "Foundry could not finish this reply after several attempts (RetryAttemptsExceeded). Wait a bit, then send again, or use New chat.";
    }
    if (err.errorName === "RetryDeadlineExceeded") {
      return "The reply exceeded Foundry’s time limit. Try a shorter prompt or retry.";
    }
    if (err.errorName === "RateLimitExceeded") {
      return "Rate limited — wait a moment and try again.";
    }
    if (err.errorDescription?.trim()) {
      return err.errorDescription;
    }
  }
  return err instanceof Error ? err.message : String(err);
}

async function continueBlockingWithRetry(
  agentRid: string,
  sid: string,
  trimmed: string,
  parameterInputs: ReturnType<typeof mergeCopilotParameterInputs>,
  generationAtSend: number,
  staleGenerationRef: MutableRefObject<number>
): Promise<SessionExchangeResult> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < BLOCKING_CONTINUE_ATTEMPTS; attempt++) {
    try {
      return await continueAgentSessionBlocking(agentRid, sid, trimmed, parameterInputs);
    } catch (e) {
      lastErr = e;
      const canRetry =
        attempt < BLOCKING_CONTINUE_ATTEMPTS - 1 &&
        shouldClientRetryBlockingContinue(e) &&
        generationAtSend === staleGenerationRef.current;
      if (!canRetry) {
        throw e;
      }
      await new Promise((r) => setTimeout(r, BLOCKING_CONTINUE_RETRY_DELAY_MS));
      if (generationAtSend !== staleGenerationRef.current) {
        throw e;
      }
    }
  }
  throw lastErr;
}

export type CopilotAgentRole = "user" | "assistant";

export interface CopilotAgentMessage {
  id: string;
  role: CopilotAgentRole;
  content: string;
}

export interface UseCopilotAgentOptions {
  /** From `NEXT_PUBLIC_AIP_AGENT_RID` — undefined disables the agent */
  agentRid: string | undefined;
  /** Optional book / UI context forwarded as string application variables */
  pageContext?: CopilotPageContext;
}

export interface UseCopilotAgentResult {
  messages: CopilotAgentMessage[];
  sessionRid: string | null;
  loading: boolean;
  error: string | null;
  configured: boolean;
  foundryReady: boolean;
  sendMessage: (text: string, parameterInputs?: Record<string, unknown>) => Promise<void>;
  /** Clears session, messages, errors, loading; next send creates a new Foundry session. */
  resetSession: () => void;
}

/** Stable key for agent RID + application variables — session must not carry across changes. */
function copilotSessionBindingKey(
  agentRid: string | undefined,
  pageContext: CopilotPageContext | undefined
): string {
  const rid = agentRid?.trim() ?? "";
  const ctx = pageContext
    ? JSON.stringify({
        assetId: pageContext.assetId ?? "",
        assetName: pageContext.assetName ?? "",
      })
    : "";
  return `${rid}|${ctx}`;
}

/**
 * Live AIP Agent session: first user turn creates a session; later turns reuse `sessionRid`
 * until reset or until agent / context binding changes.
 */
export function useCopilotAgent(options: UseCopilotAgentOptions): UseCopilotAgentResult {
  const { agentRid, pageContext } = options;
  const [sessionRid, setSessionRid] = useState<string | null>(null);
  const [messages, setMessages] = useState<CopilotAgentMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sessionRidRef = useRef<string | null>(null);
  sessionRidRef.current = sessionRid;

  /** Bumped on reset and when agent/context binding changes — drops stale async completions. */
  const staleGenerationRef = useRef(0);

  const bindingKey = copilotSessionBindingKey(agentRid, pageContext);
  const prevBindingKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevBindingKeyRef.current === null) {
      prevBindingKeyRef.current = bindingKey;
      return;
    }
    if (prevBindingKeyRef.current === bindingKey) {
      return;
    }
    prevBindingKeyRef.current = bindingKey;
    staleGenerationRef.current += 1;
    sessionRidRef.current = null;
    setSessionRid(null);
    setMessages([]);
    setError(null);
    setLoading(false);
  }, [bindingKey]);

  const foundryReady = isFoundryConfigured();
  const configured = !!agentRid?.trim();

  const resetSession = useCallback(() => {
    staleGenerationRef.current += 1;
    sessionRidRef.current = null;
    setSessionRid(null);
    setMessages([]);
    setError(null);
    setLoading(false);
  }, []);

  const sendMessage = useCallback(
    async (text: string, extraParameterInputs?: Record<string, unknown>) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;
      if (!configured || !agentRid) {
        setError("Copilot agent is not configured (set NEXT_PUBLIC_AIP_AGENT_RID).");
        return;
      }
      if (!foundryReady) {
        setError("Foundry is not configured — sign in and set Foundry environment variables.");
        return;
      }

      const generationAtSend = staleGenerationRef.current;

      setError(null);
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "user", content: trimmed },
      ]);
      setLoading(true);

      try {
        let sid = sessionRidRef.current;
        if (!sid) {
          const session = await createAgentSession(agentRid);
          if (generationAtSend !== staleGenerationRef.current) {
            return;
          }
          sid = String(session.rid);
          setSessionRid(sid);
          sessionRidRef.current = sid;
        }

        const parameterInputs = mergeCopilotParameterInputs(pageContext, extraParameterInputs);

        const result = await continueAgentSessionBlocking(
          agentRid,
          sid,
          trimmed,
          parameterInputs
        );

        if (generationAtSend !== staleGenerationRef.current) {
          return;
        }

        const markdown = String(result.agentMarkdownResponse ?? "").trim();
        setMessages((m) => [
          ...m,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content:
              markdown ||
              (result.interruptedOutput
                ? "(Response was interrupted.)"
                : "(No text returned.)"),
          },
        ]);
      } catch (e) {
        if (generationAtSend !== staleGenerationRef.current) {
          return;
        }
        setError(formatCopilotFoundryError(e));
      } finally {
        setLoading(false);
      }
    },
    [agentRid, configured, foundryReady, loading, pageContext]
  );

  return {
    messages,
    sessionRid,
    loading,
    error,
    configured,
    foundryReady,
    sendMessage,
    resetSession,
  };
}
