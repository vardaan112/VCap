import { AssetDetailView } from "@/components/portfolio/asset-detail-view";

export const dynamic = "force-dynamic";

export default function AssetDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <AssetDetailView assetId={params.id} />;
}
