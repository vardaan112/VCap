"use client";

import { motion } from "framer-motion";
import { MACRO_PULSE } from "@/lib/mock-data";

export function MacroPulseStrip() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.15, duration: 0.4 }}
      className="flex flex-wrap items-stretch gap-3 rounded-[var(--radius)] border border-border/80 bg-card/60 px-4 py-3 shadow-card backdrop-blur-sm"
    >
      {MACRO_PULSE.map((m) => (
        <div
          key={m.label}
          className="flex min-w-[140px] flex-1 items-center justify-between gap-4 border-r border-border/60 pr-4 last:border-0 last:pr-0"
        >
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {m.label}
            </div>
            <div className="mt-0.5 font-display text-lg tabular-nums text-foreground">
              {m.value}
            </div>
          </div>
          <div
            className={`text-xs tabular-nums ${
              m.delta.startsWith("+")
                ? "text-risk-medium"
                : m.delta.startsWith("−") || m.delta.startsWith("-")
                  ? "text-accent"
                  : "text-muted-foreground"
            }`}
          >
            {m.delta}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
