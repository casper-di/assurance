import { AskQuestion } from "./components/AskQuestion";
import { FaqGroups } from "./components/FaqGroups";
import { FaqHero } from "./components/FaqHero";
import { PageShell } from "@/common/layout/PageShell";
import { JsonLd } from "@/common/layout/JsonLd";
import { credits, jsonLd } from "./faq.content";
import "./faq.css";

export function FaqPage() {
  return (
    <PageShell theme="pg-faq pg-fq" type="service" largeMark credits={credits}>
      <JsonLd data={jsonLd} />
      <FaqHero />
      <FaqGroups />
      <AskQuestion />
    </PageShell>
  );
}
