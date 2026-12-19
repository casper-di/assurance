"use client";

import Link from "next/link";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

/** Erreur inattendue dans une page : on propose de réessayer ou d'appeler. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="nf">
      <div>
        <p className="k">Erreur</p>
        <h1>La page n’a pas pu s’afficher.</h1>
        <p className="t">
          Réessayez dans un instant. Si le problème continue, appelez le cabinet au {brand.phone.display}.
        </p>
        <nav aria-label="Pages utiles">
          <button type="button" onClick={reset}>
            Réessayer
          </button>
          <Link href={routes.accueil}>Revenir à l’accueil</Link>
        </nav>
      </div>
    </main>
  );
}
