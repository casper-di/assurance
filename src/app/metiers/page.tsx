import { buildMetadata } from "@/common/lib/seo/metadata";
import { MetiersPage } from "@/modules/metiers/MetiersPage";
import { meta } from "@/modules/metiers/metiers.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <MetiersPage />;
}
