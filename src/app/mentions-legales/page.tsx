import { buildMetadata } from "@/common/lib/seo/metadata";
import { MentionsLegalesPage } from "@/modules/mentions-legales/MentionsLegalesPage";
import { meta } from "@/modules/mentions-legales/mentions-legales.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <MentionsLegalesPage />;
}
