import { buildMetadata } from "@/common/lib/seo/metadata";
import { AccueilPage } from "@/modules/accueil/AccueilPage";
import { meta } from "@/modules/accueil/accueil.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <AccueilPage />;
}
