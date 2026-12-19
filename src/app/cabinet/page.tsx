import { buildMetadata } from "@/common/lib/seo/metadata";
import { CabinetPage } from "@/modules/cabinet/CabinetPage";
import { meta } from "@/modules/cabinet/cabinet.content";

export const metadata = buildMetadata(meta);

export default function Page() {
  return <CabinetPage />;
}
