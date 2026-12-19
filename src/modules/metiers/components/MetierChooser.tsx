import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function MetierChooser() {
  return (
    <section aria-labelledby="h1" className="me1">
      <div className="shell">
        <div style={{ gridColumn: "1 / span 6" }}>
          <nav aria-label="Fil d'Ariane" className="crumbs">
            <Link href={routes.accueil}>Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Votre métier</span>
          </nav>
          <h1 id="h1">Assurances construction par métier</h1>
          <p className="lead">
            Promoteur, marchand de biens ou maître d'ouvrage : les garanties ne sont pas les mêmes. Choisissez votre
            métier.
          </p>
          <nav className="chooser" aria-labelledby="h-choix">
            <h2 id="h-choix">Quel est votre métier ?</h2>
            <ul>
              <li>
                <Link href={routes.promoteur}>
                  <span>
                    <b>Promoteur immobilier</b>
                    <small>Vous vendez sur plan</small>
                  </span>
                  <span className="chips">
                    <span className="chip">GFA</span>
                    <span className="chip">DO</span>
                    <span className="chip">CNR</span>
                  </span>
                  <span className="go" aria-hidden="true">
                    <Icon name="arrow-sm" />
                  </span>
                </Link>
              </li>
              <li>
                <a href="#">
                  <span>
                    <b>Marchand de biens</b>
                    <small>Vous rénovez puis revendez</small>
                  </span>
                  <span className="chips">
                    <span className="chip">DO</span>
                    <span className="chip">CNR</span>
                  </span>
                  <span className="go" aria-hidden="true">
                    <Icon name="arrow-sm" />
                  </span>
                </a>
              </li>
              <li>
                <a href="#">
                  <span>
                    <b>Maître d'ouvrage, lotisseur</b>
                    <small>Vous faites construire ou aménagez un terrain</small>
                  </span>
                  <span className="chips">
                    <span className="chip">DO</span>
                    <span className="chip">TRC</span>
                  </span>
                  <span className="go" aria-hidden="true">
                    <Icon name="arrow-sm" />
                  </span>
                </a>
              </li>
              <li>
                <a href="#">
                  <span>
                    <b>Autre métier</b>
                    <small>AMO, investisseur, foncière</small>
                  </span>
                  <span className="chips" />
                  <span className="go" aria-hidden="true">
                    <Icon name="arrow-sm" />
                  </span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="pic" style={{ gridColumn: "7 / span 6" }}>
          <Image
            alt="Grue de chantier jaune au-dessus d'un toit de tuiles, ciel bleu"
            src="/images/grue-de-chantier-jaune-au-dessus.jpg"
            width={1280}
            height={854}
            priority
          />
        </div>
      </div>
    </section>
  );
}
