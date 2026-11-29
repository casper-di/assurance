import { Container, LinkButton, Section, Text } from '@ds/index';
import { SiteHeader } from '@site/index';
import { routes } from '@config/routes';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <Section spacing="lg"><Container>
          <Text as="h1" variant="h1">Cette page n'existe pas.</Text>
          <Text tone="muted" style={{ marginTop: 16 }}>Elle a peut-être changé d'adresse. Repartez des garanties ou de l'accueil.</Text>
          <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <LinkButton href={routes.guarantees()}>Voir les garanties</LinkButton>
            <LinkButton href={routes.home()} variant="secondary">Accueil</LinkButton>
          </div>
        </Container></Section>
      </main>
    </>
  );
}
