import { Adresse } from "./components/Adresse";
import { CabinetHero } from "./components/CabinetHero";
import { FaconDeTravailler } from "./components/FaconDeTravailler";
import { FicheIdentite } from "./components/FicheIdentite";
import { Interlocuteur } from "./components/Interlocuteur";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./cabinet.content";
import "./cabinet.css";

export function CabinetPage() {
  return (
    <PageShell theme="pg-cabinet pg-cb" type="service" credits={credits}>
      <JsonLd data={jsonLd} />
      <CabinetHero />
      <Interlocuteur />
      <FaconDeTravailler />
      <FicheIdentite />
      <Adresse />
    </PageShell>
  );
}
