import { ApresDemande } from "./components/ApresDemande";
import { DevisApercu } from "./components/DevisApercu";
import { DevisHero } from "./components/DevisHero";
import { DevisTelephone } from "./components/DevisTelephone";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./demande-de-devis.content";
import "./demande-de-devis.css";

export function DemandeDevisPage() {
  return (
    <PageShell theme="pg-demande-de-devis" type="service" credits={credits}>
      <JsonLd data={jsonLd} />
      <DevisHero />
      <ApresDemande />
      <DevisApercu />
      <DevisTelephone />
    </PageShell>
  );
}
