import Link from "next/link";
import { routes } from "@/common/config/routes";

export function Introuvable() {
  return (
    <main className="nf">
      <div>
        <p className="k">Erreur 404</p>
        <h1>Cette page n'existe pas ou a été déplacée</h1>
        <p className="t">Vous pouvez revenir à l'accueil ou demander directement une étude d'assurance construction.</p>
        <nav aria-label="Pages utiles">
          <Link href={routes.accueil}>Revenir à l'accueil</Link>
          <Link href={routes.devis}>Demander une étude</Link>
          <Link href={routes.garanties}>Voir les assurances</Link>
        </nav>
      </div>
    </main>
  );
}
