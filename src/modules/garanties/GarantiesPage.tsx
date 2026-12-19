import { GarantiesCta } from "./components/GarantiesCta";
import { GarantiesHero } from "./components/GarantiesHero";
import { GarantiesList } from "./components/GarantiesList";
import { GarantiesPhases } from "./components/GarantiesPhases";
import { GfaBand } from "./components/GfaBand";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./garanties.content";
import "./garanties.css";

export function GarantiesPage() {
  return (
    <PageShell theme="pg-garanties" type="service" credits={credits}>
      <JsonLd data={jsonLd} />
      <GarantiesHero />
      <GarantiesPhases />
      <GarantiesList />
      <GfaBand />
      <GarantiesCta />
    </PageShell>
  );
}
