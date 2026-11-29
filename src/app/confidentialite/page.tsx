import { Container, Section, Text } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { brand, contact, legal } from '@content/index';

export const metadata = buildMetadata({ title: 'Politique de confidentialité', description: 'Comment les données transmises par le formulaire sont utilisées.', path: routes.privacy(), noindex: true });

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Politique de confidentialité', path: routes.privacy() }]} title="Politique de confidentialité" />
        <Section spacing="md"><Container style={{ maxWidth: 820 }}>
          <Text>[Politique de confidentialité à rédiger avec le cabinet : responsable du traitement ({brand.legalName}), finalités (traitement des demandes d'étude), base légale, destinataires, durée de conservation, droits des personnes, contact ({contact.email}), cookies et mesure d'audience.]</Text>
        </Container></Section>
      </main>
    </>
  );
}
