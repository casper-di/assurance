import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GarantiesList() {
  return (
    <section aria-labelledby="h-five" className="sec g5">
      <div className="shell">
        <div className="cols" style={{ alignItems: "end" }}>
          <h2 id="h-five" style={{ gridColumn: "1 / span 7" }}>
            Les 5 assurances construction
          </h2>
          <p className="t-lead" style={{ gridColumn: "8 / span 5", color: "#4D5A5F" }}>
            Chaque fiche explique ce que couvre la garantie et quand la souscrire.
          </p>
        </div>
        <div style={{ marginTop: "48px" }}>
          <Link className="zrow" href={routes.dommagesOuvrage}>
            <div className="ph">
              <Image
                alt="Logements récents le long d'une avenue, montagnes au loin"
                src="/images/logements-recents-le-long.jpg"
                width={1280}
                height={900}
              />
              <span className="ab" aria-hidden="true">
                DO
              </span>
            </div>
            <div className="tx">
              <h3>Dommages-ouvrage</h3>
              <p>Préfinance la réparation des dommages de nature décennale.</p>
              <div className="when">
                <span className="tag2">Avant chantier</span>
                <span className="go" aria-hidden="true">
                  <Icon name="arrow-sm" />
                </span>
              </div>
            </div>
          </Link>
          <a className="zrow" href="#">
            <div className="ph">
              <Image
                alt="Plan d'architecte d'une façade sur papier bleu"
                src="/images/plan-d-architecte-d-une-facade.jpg"
                width={1280}
                height={736}
              />
              <span className="ab" aria-hidden="true">
                CNR
              </span>
            </div>
            <div className="tx">
              <h3>Constructeur non réalisateur</h3>
              <p>La décennale de celui qui vend un ouvrage qu'il fait construire.</p>
              <div className="when">
                <span className="tag2">Avant chantier</span>
                <span className="go" aria-hidden="true">
                  <Icon name="arrow-sm" />
                </span>
              </div>
            </div>
          </a>
          <a className="zrow" href="#">
            <div className="ph">
              <Image
                alt="Deux ouvriers casqués sur un chantier de terrassement"
                src="/images/deux-ouvriers-casques.jpg"
                width={1280}
                height={854}
              />
              <span className="ab" aria-hidden="true">
                TRC
              </span>
            </div>
            <div className="tx">
              <h3>Tous risques chantier</h3>
              <p>Les dommages matériels subis par l'ouvrage pendant les travaux.</p>
              <div className="when">
                <span className="tag2">Chantier</span>
                <span className="go" aria-hidden="true">
                  <Icon name="arrow-sm" />
                </span>
              </div>
            </div>
          </a>
          <a className="zrow" href="#">
            <div className="ph">
              <Image
                alt="Chantier en pleine rue, barrières et passants"
                src="/images/chantier-en-pleine-rue-barrieres.jpg"
                width={1280}
                height={960}
              />
              <span className="ab" aria-hidden="true">
                RCMO
              </span>
            </div>
            <div className="tx">
              <h3>RC maître d'ouvrage</h3>
              <p>Les dommages causés à des tiers du fait de l'opération.</p>
              <div className="when">
                <span className="tag2">Chantier</span>
                <span className="go" aria-hidden="true">
                  <Icon name="arrow-sm" />
                </span>
              </div>
            </div>
          </a>
          <a className="zrow" href="#">
            <div className="ph">
              <Image
                alt="Chantier de démolition entre deux immeubles en ville"
                src="/images/chantier-de-demolition-entre-deux.jpg"
                width={960}
                height={640}
              />
              <span className="ab" aria-hidden="true">
                RC Pro
              </span>
            </div>
            <div className="tx">
              <h3>RC professionnelle</h3>
              <p>Les conséquences de votre activité, selon le contrat.</p>
              <div className="when">
                <span className="tag2">Toute l'activité</span>
                <span className="go" aria-hidden="true">
                  <Icon name="arrow-sm" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
