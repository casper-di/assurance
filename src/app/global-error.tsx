"use client";

/** Dernier recours si le gabarit lui-même échoue. */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: "Arial, sans-serif", padding: "48px" }}>
        <h1>La page n’a pas pu s’afficher.</h1>
        <p>Réessayez dans un instant.</p>
        <button type="button" onClick={reset}>
          Réessayer
        </button>
      </body>
    </html>
  );
}
