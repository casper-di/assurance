import { Container, Section } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { publishedGuarantees } from '@content/index';
import { LeadForm } from '@features/lead/LeadForm';
import { ProcessSection } from '@features/shared/ProcessSection';

export const metadata = buildMetadata({
  title: 'Demander un devis ou une étude', description: "Présentez votre opération en quelques lignes : le cabinet vous rappelle pour préciser la demande.", path: routes.quote(),
});

type Props = { searchParams: Promise<{ garantie?: string }> };

export default async function QuotePage({ searchParams }: Props) {
  const { garantie } = await searchParams;
  const def = publishedGuarantees().some((g) => g.slug === garantie) ? garantie : '';
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Demander un devis', path: routes.quote() }]} eyebrow="Demande d'étude" title="Demander un devis"
          intro="Une demande peut porter sur plusieurs garanties. Une étude ne vaut pas engagement de souscription." />
        <Section spacing="md"><Container style={{ maxWidth: 880 }}><LeadForm defaultGuarantee={def} source="demande-de-devis" /></Container></Section>
        <ProcessSection />
      </main>
    </>
  );
}
