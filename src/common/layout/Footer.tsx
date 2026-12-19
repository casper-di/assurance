import Link from "next/link";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export type FooterProps = {
  /** Crédits des photos de la page (licences). */
  credits: string;
  /** Marque en très grand en bas de page. */
  largeMark?: boolean;
  /** Plus d'espace au-dessus de la marque (accueil). */
  spacious?: boolean;
};

/** Pied de page commun. */
export function Footer({ credits, largeMark = false, spacious = false }: FooterProps) {
  return (
    <footer className="shell" style={{ paddingTop: "0", paddingBottom: "24px" }}>
      <div style={{ borderTop: "1px solid rgba(0,0,0,.12)", paddingTop: "32px" }} className="g12">
        <div
          className="ft-cols"
          style={{ gridColumn: "6 / span 7", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}
        >
          <div>
            <p className="t-label" style={{ marginBottom: "16px" }}>
              Assurances et caution
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14.5px" }}>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.dommagesOuvrage}>
                  Dommages-ouvrage
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.garanties}>
                  CNR
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.garanties}>
                  TRC
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.garanties}>
                  RC maître d'ouvrage
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.garanties}>
                  RC Pro
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.cautionGfa}>
                  Caution GFA
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="t-label" style={{ marginBottom: "16px" }}>
              Votre métier
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14.5px" }}>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.promoteur}>
                  Promoteurs
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.metiers}>
                  Marchands de biens
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.metiers}>
                  Maîtres d'ouvrage
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.metiers}>
                  Lotisseurs
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.metiers}>
                  AMO
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="t-label" style={{ marginBottom: "16px" }}>
              Le cabinet
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14.5px" }}>
              <li>
                <a href="#" style={{ textDecoration: "none" }}>
                  Présentation
                </a>
              </li>
              <li>
                <a href="#" style={{ textDecoration: "none" }}>
                  Méthode
                </a>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.faq}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link style={{ textDecoration: "none" }} href={routes.devis}>
                  Demander une étude
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="t-label" style={{ marginBottom: "16px" }}>
              Contact
            </p>
            <p style={{ fontSize: "14.5px", lineHeight: "1.6" }}>
              {brand.phone.display}
              <br />
              {brand.email.display}
              <br />
              <span className="sf" style={{ fontStyle: "italic", color: "#666" }}>
                {brand.address}
              </span>
            </p>
          </div>
        </div>
      </div>
      <div
        className="ft-base"
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "48px",
          alignItems: "end",
          marginTop: spacious ? "120px" : "96px",
        }}
      >
        <p
          className="ft-mark"
          aria-hidden="true"
          style={{ font: `600 ${largeMark ? 148 : 64}px/.8 Montserrat,Arial,sans-serif`, letterSpacing: "-0.03em" }}
        >
          {brand.name}
        </p>
        <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#666", paddingBottom: "4px" }}>
          <p>
            [Raison sociale], [Statut : à valider], ORIAS n° [à compléter] (orias.fr), [Autorité de contrôle et
            médiation : à compléter]
          </p>
          <p style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "6px" }}>
            <Link href={routes.mentions}>Mentions légales</Link>
            <Link href={routes.mentions}>Confidentialité</Link>
            <Link href={routes.mentions}>Réclamations</Link>
            <Link href={routes.mentions}>Cookies</Link>
            <span>Photos : {credits}</span>
            <span>© 2026</span>
            <span>Maquette : contenus entre crochets à valider ; aucun chiffre, avis ou logo réel.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
