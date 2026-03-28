"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function PremiumCard({
  className,
  children,
  hover = true,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        hover
          ? { boxShadow: "0 12px 40px -10px rgba(0,0,0,0.65)" }
          : undefined
      }
      className={cn(
        "rounded-[var(--radius)] border border-border/80 bg-card/95 text-card-foreground shadow-card backdrop-blur-sm",
        hover && "transition-colors duration-200 hover:border-border",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
