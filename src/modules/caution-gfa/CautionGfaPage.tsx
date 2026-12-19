import { GfaCalendrier } from "./components/GfaCalendrier";
import { GfaCaution } from "./components/GfaCaution";
import { GfaCta } from "./components/GfaCta";
import { GfaHero } from "./components/GfaHero";
import { GfaPieces } from "./components/GfaPieces";
import { GfaQuestions } from "./components/GfaQuestions";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./caution-gfa.content";
import "./caution-gfa.css";

export function CautionGfaPage() {
  return (
    <PageShell theme="pg-caution-gfa" type="service" credits={credits}>
      <JsonLd data={jsonLd} />
      <GfaHero />
      <GfaCaution />
      <GfaCalendrier />
      <GfaPieces />
      <GfaQuestions />
      <GfaCta />
    </PageShell>
  );
}
