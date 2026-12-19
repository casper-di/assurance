import { Couverture } from "./components/Couverture";
import { DoCta } from "./components/DoCta";
import { DoHero } from "./components/DoHero";
import { DoQuestions } from "./components/DoQuestions";
import { DureeProtection } from "./components/DureeProtection";
import { GarantiesLiees } from "./components/GarantiesLiees";
import { Pieces } from "./components/Pieces";
import { PrixChapitre } from "./components/PrixChapitre";
import { PrixFacteurs } from "./components/PrixFacteurs";
import { SinistreEtapes } from "./components/SinistreEtapes";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./dommages-ouvrage.content";
import "./dommages-ouvrage.css";

export function DommagesOuvragePage() {
  return (
    <PageShell theme="pg-dommages-ouvrage" type="service" largeMark credits={credits}>
      <JsonLd data={jsonLd} />
      <DoHero />
      <Couverture />
      <DureeProtection />
      <SinistreEtapes />
      <PrixChapitre />
      <PrixFacteurs />
      <Pieces />
      <DoQuestions />
      <GarantiesLiees />
      <DoCta />
    </PageShell>
  );
}
