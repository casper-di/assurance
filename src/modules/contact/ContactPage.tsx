import { ContactHero } from "./components/ContactHero";
import { EtudeBand } from "./components/EtudeBand";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./contact.content";
import "./contact.css";

export function ContactPage() {
  return (
    <PageShell theme="pg-contact pg-ct" type="service" credits={credits}>
      <JsonLd data={jsonLd} />
      <ContactHero />
      <EtudeBand />
    </PageShell>
  );
}
