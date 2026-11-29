'use client';
import { useEffect } from 'react';
import { Alert, Button, Container, LinkButton, Section } from '@ds/index';
import { routes } from '@config/routes';

/** Erreur inattendue dans une page : message clair, nouvelle tentative, sortie vers l'accueil. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <main id="contenu">
      <Section spacing="lg"><Container style={{ maxWidth: 760 }}>
        <h1 style={{ fontSize: 40, letterSpacing: '-0.03em', lineHeight: 1.1 }}>Cette page n&apos;a pas pu s&apos;afficher.</h1>
        <div style={{ marginTop: 24 }}>
          <Alert tone="error" title="Une erreur est survenue de notre côté.">Réessayez ; si le problème continue, contactez le cabinet par téléphone. {error.digest && <>Référence : {error.digest}</>}</Alert>
        </div>
        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Button onClick={reset}>Réessayer</Button>
          <LinkButton href={routes.home()} variant="secondary">Retour à l&apos;accueil</LinkButton>
        </div>
      </Container></Section>
    </main>
  );
}
