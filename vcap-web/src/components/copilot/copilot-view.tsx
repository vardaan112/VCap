"use client";

import { useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { COPILOT_SUGGESTED } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { MessageSquarePlus, Send, Sparkles } from "lucide-react";
import { useCopilotAgent, type CopilotAgentMessage } from "@/hooks/useCopilotAgent";
import { getAipAgentRid } from "@/lib/foundry/config";
import type { CopilotPageContext } from "@/lib/foundry/agent";

const WELCOME_CONFIGURED =
  "Good afternoon. I'm connected to your published AIP agent. Ask about exposures, regions, alerts, or what to review — or tap a suggested prompt.";

const WELCOME_UNCONFIGURED =
  "Set NEXT_PUBLIC_AIP_AGENT_RID in your environment to enable the live Palantir AIP agent. Foundry sign-in is required.";

export function CopilotView({ pageContext }: { pageContext?: CopilotPageContext }) {
  const agentRid = getAipAgentRid();
  const agent = useCopilotAgent({ agentRid, pageContext });

  const bottomRef = useRef<HTMLDivElement>(null);

  const displayMessages: CopilotAgentMessage[] = useMemo(() => {
    if (agent.messages.length > 0) {
      return agent.messages;
    }
    return [
      {
        id: "welcome",
        role: "assistant",
        content: agent.configured ? WELCOME_CONFIGURED : WELCOME_UNCONFIGURED,
      },
    ];
  }, [agent.messages, agent.configured]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayMessages, agent.loading]);

  function send(text?: string) {
    const t = (text ?? "").trim();
    if (!t || agent.loading) return;
    void agent.sendMessage(t);
  }

  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="mx-auto flex max-w-[900px] flex-col gap-4">
      {agent.error ? (
        <p className="rounded-lg border border-risk-high/30 bg-risk-high/10 px-3 py-2 text-sm text-risk-high/95">
          {agent.error}
        </p>
      ) : null}
      {!agent.foundryReady ? (
        <p className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-xs text-muted-foreground">
          Connect Foundry (environment variables + sign in) to use the live agent.
        </p>
      ) : null}

      <PremiumCard className="border-accent/15 bg-gradient-to-br from-card via-card to-copilot-tint/5">
        <CardContent className="flex flex-wrap gap-2 p-4">
          <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Suggested
          </span>
          {COPILOT_SUGGESTED.map((p) => (
            <Button
              key={p}
              type="button"
              variant="outline"
              size="sm"
              disabled={!agent.configured || !agent.foundryReady || agent.loading}
              className="h-8 rounded-full border-border/80 bg-muted/10 text-xs font-normal hover:bg-muted/30"
              onClick={() => send(p)}
            >
              {p}
            </Button>
          ))}
        </CardContent>
      </PremiumCard>

      <PremiumCard className="flex min-h-[560px] flex-col">
        <CardContent className="flex flex-1 flex-col p-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 px-4 py-3">
            <span className="text-xs font-medium text-muted-foreground">Conversation</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              onClick={() => agent.resetSession()}
              disabled={
                !agent.configured ||
                !agent.foundryReady ||
                (agent.messages.length === 0 &&
                  !agent.sessionRid &&
                  !agent.loading &&
                  !agent.error)
              }
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              New chat
            </Button>
          </div>
          <ScrollArea className="min-h-[440px] flex-1 px-4 py-4">
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {displayMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "flex",
                      msg.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-relaxed shadow-sm",
                        msg.role === "user"
                          ? "border-border/60 bg-muted/40 text-foreground"
                          : "border-accent/20 bg-copilot-tint/5 text-foreground/95"
                      )}
                    >
                      {msg.role === "assistant" && (
                        <div className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-accent">
                          <Sparkles className="h-3 w-3" />
                          Vantage Copilot
                        </div>
                      )}
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {agent.loading ? (
                <div className="flex justify-start text-xs text-muted-foreground">
                  Thinking…
                </div>
              ) : null}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>
          <div className="border-t border-border/60 p-4">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const v = inputRef.current?.value ?? "";
                send(v);
                if (inputRef.current) inputRef.current.value = "";
              }}
            >
              <Input
                ref={inputRef}
                name="copilot-input"
                placeholder="Ask about exposures, regions, or what to review…"
                disabled={!agent.configured || !agent.foundryReady || agent.loading}
                className="h-11 border-border/80 bg-muted/20"
              />
              <Button
                type="submit"
                size="icon"
                className="h-11 w-11 shrink-0"
                disabled={!agent.configured || !agent.foundryReady || agent.loading}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              {agent.configured && agent.foundryReady
                ? "Powered by Palantir AIP Agents · use New chat for a fresh session"
                : "Configure agent RID and Foundry to enable live responses"}
            </p>
          </div>
        </CardContent>
      </PremiumCard>
    </div>
  );
}
