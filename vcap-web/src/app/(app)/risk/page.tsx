import { AppShell } from "@/components/layout/app-shell";
import { RiskIntelligenceView } from "@/components/risk/risk-intelligence-view";

export default function RiskPage() {
  return (
    <AppShell title="Risk intelligence">
      <RiskIntelligenceView />
    </AppShell>
  );
}
