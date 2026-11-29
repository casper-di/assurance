import { Container, Section } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { GuaranteeGrid } from '@features/guarantees/GuaranteeGrid';
import { GuaranteesByPhase } from '@features/guarantees/GuaranteesByPhase';
import { LeadSection } from '@features/lead/LeadSection';

export const metadata = buildMetadata({
  title: 'Garanties construction et garanties financières',
  description: 'GFA, dommages-ouvrage, CNR, TRC, RC maître d’ouvrage, RC Pro : à quoi sert chaque garantie et à quel moment de l’opération la souscrire.',
  path: routes.guarantees(),
});

export default function GuaranteesPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Garanties', path: routes.guarantees() }]} eyebrow="Garanties" title="Les garanties d'une opération immobilière"
          intro="Six garanties, chacune avec son rôle et son moment dans l'opération. Choisissez une fiche, ou faites étudier l'ensemble de votre projet." />
        <Section spacing="md"><Container><GuaranteeGrid /></Container></Section>
        <GuaranteesByPhase headingId="garanties-etapes" />
        <LeadSection source="garanties" />
      </main>
    </>
  );
}
