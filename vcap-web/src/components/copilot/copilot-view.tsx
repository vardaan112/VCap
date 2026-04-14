"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumCard } from "@/components/premium/premium-card";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { COPILOT_SUGGESTED } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Send, Sparkles, FileText, Bell } from "lucide-react";

type Role = "user" | "assistant";

interface Citation {
  kind: "asset" | "alert";
  id: string;
  label: string;
}

interface Message {
  id: string;
  role: Role;
  content: string;
  citations?: Citation[];
}

const seed: Message[] = [
  {
    id: "m0",
    role: "assistant",
    content:
      "Good afternoon. I am ready to reason across your consolidated book — exposures, alerts, and scenarios are loaded from the mock dataset. Ask in plain English or tap a suggested prompt.",
  },
];

function mockReply(text: string): Message {
  const lower = text.toLowerCase();
  if (lower.includes("hurricane")) {
    return {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "The highest near-term hurricane exposure is concentrated in Gulf Coast Logistics Park and Bayview Multifamily (Florida Gulf Coast). Together they represent roughly $90M of book value inside the mock advisory cone under a severe wind + surge scenario. I recommend confirming property insurance towers and named-storm deductibles within 48 hours.",
      citations: [
        { kind: "asset", id: "AST-001", label: "Gulf Coast Logistics Park" },
        { kind: "asset", id: "AST-002", label: "Bayview Multifamily Portfolio" },
        { kind: "alert", id: "al-1", label: "Gulf Coast storm track" },
      ],
    };
  }
  if (lower.includes("southeast asia") || lower.includes("asia")) {
    return {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "Southeast Asia instability primarily propagates through BluePeak Semiconductors and the Southeast Asia Consumer Fund regional sleeve (~$130M combined). Export control and FX headlines could compress multiples faster than fundamentals.",
      citations: [
        { kind: "asset", id: "AST-005", label: "Southeast Asia Consumer Fund" },
        { kind: "asset", id: "AST-003", label: "BluePeak Semiconductors" },
        { kind: "alert", id: "al-2", label: "Semiconductor supply — Asia" },
      ],
    };
  }
  if (lower.includes("quarter") || lower.includes("review")) {
    return {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "This quarter, prioritize: (1) Gulf weather overlap on logistics + multifamily, (2) EU AIFMD marketing draft impact on Southeast Asia Consumer Fund LP pipeline, (3) concentration check on BluePeak vs IPS caps. I can generate a one-page brief for your investment committee.",
      citations: [
        { kind: "asset", id: "AST-005", label: "Southeast Asia Consumer Fund" },
        { kind: "alert", id: "al-3", label: "EU fund marketing rule proposal" },
      ],
    };
  }
  if (lower.includes("liquidity")) {
    return {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "T+2 liquidity sleeves (NorthBridge Treasury Ladder + muni basket + listed REIT) are material versus policy minimums in the mock file. Locked PE and illiquid real assets dominate the long tail; nearest actionable windows are T+90 on select RE. No breach flags in the current ladder view.",
      citations: [
        { kind: "asset", id: "AST-006", label: "NorthBridge Treasury Ladder" },
        { kind: "asset", id: "AST-005", label: "Southeast Asia Consumer Fund" },
      ],
    };
  }
  return {
    id: crypto.randomUUID(),
    role: "assistant",
    content:
      "I can connect that question to specific line items once you name a region, sector, or risk channel. Try asking about Gulf weather, Asia supply chains, regulatory drafts, or liquidity — or reference any position from Portfolio.",
    citations: [
      { kind: "asset", id: "AST-001", label: "Gulf Coast Logistics Park" },
      { kind: "alert", id: "rf-1", label: "Tropical system — Gulf" },
    ],
  };
}

export function CopilotView() {
  const [messages, setMessages] = useState<Message[]>(seed);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send(text?: string) {
    const t = (text ?? input).trim();
    if (!t) return;
    setInput("");
    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", content: t },
    ]);
    setTimeout(() => {
      setMessages((m) => [...m, mockReply(t)]);
    }, 400);
  }

  return (
    <div className="mx-auto flex max-w-[900px] flex-col gap-4">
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
          <ScrollArea className="min-h-[440px] flex-1 px-4 py-4">
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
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
                      <p>{msg.content}</p>
                      {msg.citations && msg.citations.length > 0 && (
                        <div className="mt-3 border-t border-border/60 pt-3">
                          <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                            Referenced in your book
                          </p>
                          <div className="flex flex-col gap-2">
                            {msg.citations.map((c) => (
                              <Link
                                key={c.id + c.kind}
                                href={
                                  c.kind === "asset"
                                    ? `/portfolio/${c.id}`
                                    : "/risk"
                                }
                                className="flex items-center gap-2 rounded-md border border-border/50 bg-card/50 px-2 py-2 text-xs transition-colors hover:border-primary/30 hover:bg-muted/20"
                              >
                                {c.kind === "asset" ? (
                                  <FileText className="h-3.5 w-3.5 shrink-0 text-primary" />
                                ) : (
                                  <Bell className="h-3.5 w-3.5 shrink-0 text-risk-medium" />
                                )}
                                <span className="text-foreground">{c.label}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={bottomRef} />
            </div>
          </ScrollArea>
          <div className="border-t border-border/60 p-4">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about exposures, regions, or what to review…"
                className="h-11 border-border/80 bg-muted/20"
              />
              <Button type="submit" size="icon" className="h-11 w-11 shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              Mock responses only · No data leaves your browser
            </p>
          </div>
        </CardContent>
      </PremiumCard>
    </div>
  );
}
