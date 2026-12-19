import { MentionsLegales } from "./components/MentionsLegales";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./mentions-legales.content";
import "./mentions-legales.css";

export function MentionsLegalesPage() {
  return (
    <PageShell theme="pg-mentions-legales" type="service" largeMark credits={credits}>
      <JsonLd data={jsonLd} />
      <MentionsLegales />
    </PageShell>
  );
}
