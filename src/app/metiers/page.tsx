import { Container, Section } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { ProfessionRows } from '@features/professions/ProfessionRows';
import { LeadSection } from '@features/lead/LeadSection';

export const metadata = buildMetadata({
  title: 'Assurances construction par métier',
  description: "Promoteurs, marchands de biens, maîtres d'ouvrage : les garanties à étudier selon votre activité.",
  path: routes.professions(),
});

export default function ProfessionsPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Votre métier', path: routes.professions() }]} eyebrow="Votre métier" title="Des garanties étudiées selon votre activité"
          intro="Chaque métier a ses garanties. Choisissez le vôtre pour voir celles qui vous concernent." />
        <Section spacing="md"><Container><ProfessionRows headingLevel="h2" /></Container></Section>
        <LeadSection source="metiers" />
      </main>
    </>
  );
}
