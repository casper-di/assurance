import { buildMetadata } from "@/common/lib/seo/metadata";
import { DemandeDevisPage } from "@/modules/demande-de-devis/DemandeDevisPage";
import { meta } from "@/modules/demande-de-devis/demande-de-devis.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <DemandeDevisPage />;
}
