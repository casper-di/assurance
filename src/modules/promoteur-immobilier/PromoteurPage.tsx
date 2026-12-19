import { CasType } from "./components/CasType";
import { GfaBandeau } from "./components/GfaBandeau";
import { Parcours } from "./components/Parcours";
import { PromoteurCta } from "./components/PromoteurCta";
import { PromoteurHero } from "./components/PromoteurHero";
import { PromoteurQuestions } from "./components/PromoteurQuestions";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./promoteur-immobilier.content";
import "./promoteur-immobilier.css";

export function PromoteurPage() {
  return (
    <PageShell theme="pg-promoteur-immobilier pg-pr" type="service" credits={credits}>
      <JsonLd data={jsonLd} />
      <PromoteurHero />
      <Parcours />
      <GfaBandeau />
      <PromoteurQuestions />
      <CasType />
      <PromoteurCta />
    </PageShell>
  );
}
