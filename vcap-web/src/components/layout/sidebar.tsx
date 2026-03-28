"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PieChart,
  Radio,
  MessageSquare,
  FileText,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/portfolio", label: "Portfolio", icon: PieChart },
  { href: "/risk", label: "Risk intelligence", icon: Radio },
  { href: "/copilot", label: "Copilot", icon: MessageSquare },
  { href: "/reports", label: "Reports", icon: FileText },
] as const;

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-full w-[260px] shrink-0 flex-col border-r border-border/80 bg-card/40 backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
          <Shield className="h-5 w-5 text-primary" strokeWidth={1.75} />
        </div>
        <div>
          <div className="font-display text-lg font-semibold tracking-tight text-foreground">
            Vantage
          </div>
          <div className="text-xs text-muted-foreground">Risk intelligence</div>
        </div>
      </div>
      <Separator className="opacity-60" />
      <nav className="flex flex-1 flex-col gap-1 p-4">
        {nav.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-muted/70 text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )}
                strokeWidth={1.75}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4">
        <div className="rounded-lg border border-border/80 bg-muted/20 p-4">
          <div className="text-xs font-medium text-foreground">Northlake Office</div>
          <div className="mt-1 text-xs text-muted-foreground">
            Consolidated book · Mock data
          </div>
        </div>
      </div>
    </aside>
  );
}
