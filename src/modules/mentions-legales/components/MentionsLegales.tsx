import Link from "next/link";
import { routes } from "@/common/config/routes";

export function MentionsLegales() {
  return (
    <section aria-labelledby="h1" className="shell" style={{ paddingTop: "40px", paddingBottom: "120px" }}>
      <nav aria-label="Fil d'Ariane" className="crumbs" style={{ color: "#666" }}>
        <Link style={{ color: "#666" }} href={routes.accueil}>
          Accueil
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" style={{ color: "#000" }}>
          Mentions légales
        </span>
      </nav>
      <h1 id="h1" className="t-h1" style={{ marginTop: "40px" }}>
        Mentions légales
      </h1>
      <p className="t-body muted" style={{ marginTop: "16px" }}>
        Mise à jour : [date à compléter]
      </p>
      <div className="cols" style={{ marginTop: "56px" }}>
        <nav
          aria-label="Sommaire"
          className="toc hide-m"
          style={{ gridColumn: "1 / span 3", alignSelf: "start", borderBottom: "1px solid #E5E4E4" }}
        >
          <a href="#" className="is-active">
            Éditeur du site
          </a>
          <a href="#" className="">
            Statut d'intermédiaire
          </a>
          <a href="#" className="">
            Hébergement
          </a>
          <a href="#" className="">
            Médiation et réclamations
          </a>
          <a href="#" className="">
            Propriété intellectuelle
          </a>
          <a href="#" className="">
            Crédits photos
          </a>
        </nav>
        <div style={{ gridColumn: "5 / span 7" }}>
          <h2 className="t-h3" style={{ fontWeight: "400", marginTop: "0px", paddingTop: "0px", borderTop: "0" }}>
            Éditeur du site
          </h2>
          <p className="t-body" style={{ marginTop: "14px", maxWidth: "680px" }}>
            [Raison sociale], [forme juridique] au capital de [montant], dont le siège est situé [adresse]. Directeur de
            la publication : [nom].
          </p>
          <h2
            className="t-h3"
            style={{ fontWeight: "400", marginTop: "48px", paddingTop: "32px", borderTop: "1px solid #E5E4E4" }}
          >
            Statut d'intermédiaire
          </h2>
          <p className="t-body" style={{ marginTop: "14px", maxWidth: "680px" }}>
            [Statut à valider] immatriculé à l'ORIAS sous le n° [à compléter], vérifiable sur orias.fr. Activité
            contrôlée par l'ACPR.
          </p>
          <h2
            className="t-h3"
            style={{ fontWeight: "400", marginTop: "48px", paddingTop: "32px", borderTop: "1px solid #E5E4E4" }}
          >
            Hébergement
          </h2>
          <p className="t-body" style={{ marginTop: "14px", maxWidth: "680px" }}>
            [Nom de l'hébergeur, adresse, téléphone.]
          </p>
          <h2
            className="t-h3"
            style={{ fontWeight: "400", marginTop: "48px", paddingTop: "32px", borderTop: "1px solid #E5E4E4" }}
          >
            Médiation et réclamations
          </h2>
          <p className="t-body" style={{ marginTop: "14px", maxWidth: "680px" }}>
            Réclamations : [adresse dédiée]. Médiateur : [nom et coordonnées du médiateur].
          </p>
          <h2
            className="t-h3"
            style={{ fontWeight: "400", marginTop: "48px", paddingTop: "32px", borderTop: "1px solid #E5E4E4" }}
          >
            Propriété intellectuelle
          </h2>
          <p className="t-body" style={{ marginTop: "14px", maxWidth: "680px" }}>
            Les textes, la marque et la mise en page sont la propriété de [raison sociale], sauf mention contraire.
          </p>
          <h2
            className="t-h3"
            style={{ fontWeight: "400", marginTop: "48px", paddingTop: "32px", borderTop: "1px solid #E5E4E4" }}
          >
            Crédits photos
          </h2>
          <p className="t-body" style={{ marginTop: "14px", maxWidth: "680px" }}>
            Les photographies proviennent de Wikimedia Commons ; auteurs et licences sont indiqués en pied de page.
          </p>
        </div>
      </div>
    </section>
  );
}
