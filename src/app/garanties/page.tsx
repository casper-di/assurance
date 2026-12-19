import { buildMetadata } from "@/common/lib/seo/metadata";
import { GarantiesPage } from "@/modules/garanties/GarantiesPage";
import { meta } from "@/modules/garanties/garanties.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <GarantiesPage />;
}
