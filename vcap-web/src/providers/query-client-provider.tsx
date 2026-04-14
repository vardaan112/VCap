"use client";

import { useState, type ReactNode } from "react";
import {
  QueryClient,
  QueryClientProvider as TanStackProvider,
} from "@tanstack/react-query";

function makeClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 30 * 60 * 1000,
        refetchOnWindowFocus: true,
        retry: 1,
      },
    },
  });
}

export function QueryClientProvider({ children }: { children: ReactNode }) {
  const [client] = useState(makeClient);
  return <TanStackProvider client={client}>{children}</TanStackProvider>;
}
