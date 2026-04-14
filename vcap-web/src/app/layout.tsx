import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@/providers/query-client-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vantage — Portfolio risk intelligence",
  description: "AI-powered portfolio and asset risk intelligence for family offices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${dmSerif.variable} min-h-screen font-sans antialiased`}
      >
        <QueryClientProvider>
          <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
