'use client';
/** Dernier filet : erreur dans la mise en page elle-même (sans dépendances, styles en ligne). */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: 'Arial, sans-serif', padding: 48 }}>
        <h1>Le site est momentanément indisponible.</h1>
        <p>Réessayez dans un instant.</p>
        <button onClick={reset} style={{ marginTop: 16, padding: '12px 20px' }}>Réessayer</button>
      </body>
    </html>
  );
}
