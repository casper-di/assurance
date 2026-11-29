import { Suspense } from 'react';
import { Container, Section } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { LeadForm } from '@features/lead/LeadForm';
import { QuoteLeadForm } from '@features/lead/QuoteLeadForm';
import { ProcessSection } from '@features/shared/ProcessSection';

export const metadata = buildMetadata({
  title: 'Demander un devis ou une étude', description: "Présentez votre opération en quelques lignes : le cabinet vous rappelle pour préciser la demande.", path: routes.quote(),
});

export default function QuotePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Demander un devis', path: routes.quote() }]} eyebrow="Demande d'étude" title="Demander un devis"
          intro="Une demande peut porter sur plusieurs garanties. Une étude ne vaut pas engagement de souscription." />
        <Section spacing="md"><Container style={{ maxWidth: 880 }}><Suspense fallback={<LeadForm source="demande-de-devis" />}><QuoteLeadForm /></Suspense></Container></Section>
        <ProcessSection />
      </main>
    </>
  );
}
