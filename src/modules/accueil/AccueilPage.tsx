import { CabinetTeaser } from "./components/CabinetTeaser";
import { GarantiesParEtape } from "./components/GarantiesParEtape";
import { GarantiesParEtapeMobile } from "./components/GarantiesParEtapeMobile";
import { GfaTeaser } from "./components/GfaTeaser";
import { HomeCtaBand } from "./components/HomeCtaBand";
import { HomeFaq } from "./components/HomeFaq";
import { HomeHero } from "./components/HomeHero";
import { HomeHeroMobile } from "./components/HomeHeroMobile";
import { HomeLeadForm } from "./components/HomeLeadForm";
import { Methode } from "./components/Methode";
import { MetiersList } from "./components/MetiersList";
import { Reperes } from "./components/Reperes";
import { PageShell } from "@/common/layout/PageShell";
import { credits } from "./accueil.content";
import "./accueil.css";

export function AccueilPage() {
  return (
    <PageShell theme="pg-accueil" type="service" header={false} spacious largeMark credits={credits}>
      <HomeHero />
      <HomeHeroMobile />
      <Reperes />
      <GarantiesParEtape />
      <GarantiesParEtapeMobile />
      <GfaTeaser />
      <CabinetTeaser />
      <MetiersList />
      <Methode />
      <HomeCtaBand />
      <HomeLeadForm />
      <HomeFaq />
    </PageShell>
  );
}
