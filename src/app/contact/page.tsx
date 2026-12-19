import { buildMetadata } from "@/common/lib/seo/metadata";
import { ContactPage } from "@/modules/contact/ContactPage";
import { meta } from "@/modules/contact/contact.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <ContactPage />;
}
