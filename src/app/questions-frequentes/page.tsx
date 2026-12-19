import { buildMetadata } from "@/common/lib/seo/metadata";
import { FaqPage } from "@/modules/faq/FaqPage";
import { meta } from "@/modules/faq/faq.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <FaqPage />;
}
