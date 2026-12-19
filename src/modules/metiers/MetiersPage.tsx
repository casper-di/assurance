import { MetierAbsent } from "./components/MetierAbsent";
import { MetierChooser } from "./components/MetierChooser";
import { MetierPair } from "./components/MetierPair";
import { PromoteursSpotlight } from "./components/PromoteursSpotlight";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./metiers.content";
import "./metiers.css";

export function MetiersPage() {
  return (
    <PageShell theme="pg-metiers pg-me" type="service" credits={credits}>
      <JsonLd data={jsonLd} />
      <MetierChooser />
      <PromoteursSpotlight />
      <MetierPair />
      <MetierAbsent />
    </PageShell>
  );
}
