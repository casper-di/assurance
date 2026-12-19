import { buildMetadata } from "@/common/lib/seo/metadata";
import { CautionGfaPage } from "@/modules/caution-gfa/CautionGfaPage";
import { meta } from "@/modules/caution-gfa/caution-gfa.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <CautionGfaPage />;
}
