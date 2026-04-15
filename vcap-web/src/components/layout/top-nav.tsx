"use client";

import { useState } from "react";
import { Bell, Search, Command } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "@/components/layout/sidebar";
import { Menu } from "lucide-react";
import { signOutFromFoundry } from "@/lib/foundry/auth";
import { resetFoundryClient } from "@/lib/foundry/client";
import { isFoundryConfigured } from "@/lib/foundry/config";

export function TopNav({ title }: { title: string }) {
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOutFoundry() {
    if (!isFoundryConfigured() || signingOut) return;
    setSigningOut(true);
    try {
      await signOutFromFoundry();
    } catch (e) {
      console.error("[Foundry] sign out failed", e);
    } finally {
      resetFoundryClient();
      window.location.assign("/dashboard");
    }
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border/80 bg-background/80 px-4 backdrop-blur-md md:px-8">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] border-border p-0">
          <Sidebar className="w-full border-0 bg-transparent" />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h1 className="truncate font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          {title}
        </h1>
        <p className="hidden text-xs text-muted-foreground sm:block">
          As of Mar 28, 2026 · All figures illustrative
        </p>
      </div>

      <div className="hidden max-w-md flex-1 md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search assets, alerts, entities…"
            className="h-10 border-border/80 bg-muted/20 pl-9 pr-12"
          />
          <span className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-0.5 rounded border border-border/80 bg-muted/40 px-1.5 py-0.5 text-[10px] text-muted-foreground">
            <Command className="h-3 w-3" />K
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-risk-high ring-2 ring-background" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2 px-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/15 text-xs font-medium text-primary">
                  EM
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-left text-sm font-medium lg:block">
                E. Mercer
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Session</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>Profile</DropdownMenuItem>
            <DropdownMenuItem disabled>Preferences</DropdownMenuItem>
            {isFoundryConfigured() ? (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  disabled={signingOut}
                  className="cursor-pointer text-foreground focus:text-foreground"
                  onClick={() => void handleSignOutFoundry()}
                >
                  {signingOut ? "Signing out…" : "Sign out of Foundry"}
                </DropdownMenuItem>
              </>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
