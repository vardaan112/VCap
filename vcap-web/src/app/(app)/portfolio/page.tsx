import { AppShell } from "@/components/layout/app-shell";
import { PortfolioView } from "@/components/portfolio/portfolio-view";

export default function PortfolioPage() {
  return (
    <AppShell title="Portfolio">
      <PortfolioView />
    </AppShell>
  );
}
