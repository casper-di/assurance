import { Container, Section, Text } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { brand, contact, legal } from '@content/index';

export const metadata = buildMetadata({ title: 'Mentions légales', description: 'Éditeur, hébergeur et informations réglementaires du site.', path: routes.legal(), noindex: true });

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Mentions légales', path: routes.legal() }]} title="Mentions légales" />
        <Section spacing="md"><Container style={{ maxWidth: 820 }}>
          <Text as="h2" variant="title">Éditeur</Text>
          <Text>{brand.legalName} · SIREN {legal.siren} · {contact.address.street}, {contact.address.postalCode} {contact.address.city}. Directeur de la publication : {legal.publisher}.</Text>
          <Text as="h2" variant="title" style={{ marginTop: 32 }}>Statut et contrôle</Text>
          <Text>{legal.status} · ORIAS {legal.orias} · Autorité de contrôle : {legal.supervisor} · Médiateur : {legal.mediator} · Réclamations : {legal.complaints}.</Text>
          <Text as="h2" variant="title" style={{ marginTop: 32 }}>Hébergement</Text>
          <Text>{legal.host}</Text>
          <Text as="h2" variant="title" style={{ marginTop: 32 }}>Crédits photo</Text>
          <Text>Photographies issues de Wikimedia Commons, sous licence CC0 ou du domaine public.</Text>
        </Container></Section>
      </main>
    </>
  );
}
