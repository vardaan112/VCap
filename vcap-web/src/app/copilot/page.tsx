import { AppShell } from "@/components/layout/app-shell";
import { CopilotView } from "@/components/copilot/copilot-view";
import type { CopilotPageContext } from "@/lib/foundry/agent";

function pickString(v: string | string[] | undefined): string | undefined {
  if (typeof v === "string") return v;
  if (Array.isArray(v) && typeof v[0] === "string") return v[0];
  return undefined;
}

export default function CopilotPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const assetId = pickString(searchParams?.assetId);
  const assetName = pickString(searchParams?.assetName);

  const pageContext: CopilotPageContext | undefined =
    assetId || assetName
      ? {
          ...(assetId ? { assetId } : {}),
          ...(assetName ? { assetName } : {}),
        }
      : undefined;

  return (
    <AppShell title="Copilot">
      <CopilotView pageContext={pageContext} />
    </AppShell>
  );
}
