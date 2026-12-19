import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GarantiesPhases() {
  return (
    <section aria-labelledby="h-when" className="sec gp">
      <div className="shell">
        <div className="cols" style={{ alignItems: "end" }}>
          <h2 id="h-when" style={{ gridColumn: "1 / span 7" }}>
            Quelle garantie, à quel moment de l'opération
          </h2>
          <p className="t-body" style={{ gridColumn: "8 / span 5", color: "#4D5A5F" }}>
            Lecture indicative : chaque garantie dépend de l'étude du dossier et de l'acceptation par l'assureur ou le
            garant.
          </p>
        </div>
        <div className="plans">
          <div className="plan">
            <span className="ph">Phase 1</span>
            <h3>Terrain et montage</h3>
            <div className="cnt">
              <b>1</b>
              <span>garantie en cours</span>
            </div>
            <ul>
              <li className="todo">
                <i aria-hidden="true">
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>
                </i>
                <span>
                  <b>DO</b> Dommages-ouvrage<small>À souscrire avant le chantier</small>
                  <span className="sr-only"> : à souscrire</span>
                </span>
              </li>
              <li className="todo">
                <i aria-hidden="true">
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>
                </i>
                <span>
                  <b>CNR</b> Constructeur non réalisateur<small>À souscrire avant le chantier</small>
                  <span className="sr-only"> : à souscrire</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>TRC</b> Tous risques chantier<span className="sr-only"> : non concernée</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>RCMO</b> RC maître d'ouvrage<span className="sr-only"> : non concernée</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>RC Pro</b> RC professionnelle<span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>GFA</b> Caution GFA<span className="sr-only"> : non concernée</span>
                </span>
              </li>
            </ul>
            <div className="cta">
              <Link className="explore" href={routes.devis}>
                <span className="lbl">Faire étudier cette phase</span>
                <span className="arr">
                  <Icon name="arrow-sm" />
                </span>
              </Link>
            </div>
          </div>
          <div className="plan">
            <span className="ph">Phase 2</span>
            <h3>Lancement et ventes</h3>
            <div className="cnt">
              <b>2</b>
              <span>garanties en cours</span>
            </div>
            <ul>
              <li className="todo">
                <i aria-hidden="true">
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>
                </i>
                <span>
                  <b>DO</b> Dommages-ouvrage<small>À souscrire avant le chantier</small>
                  <span className="sr-only"> : à souscrire</span>
                </span>
              </li>
              <li className="todo">
                <i aria-hidden="true">
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>
                </i>
                <span>
                  <b>CNR</b> Constructeur non réalisateur<small>À souscrire avant le chantier</small>
                  <span className="sr-only"> : à souscrire</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>TRC</b> Tous risques chantier<span className="sr-only"> : non concernée</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>RCMO</b> RC maître d'ouvrage<span className="sr-only"> : non concernée</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>RC Pro</b> RC professionnelle<span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>GFA</b> Caution GFA<small>Dès les ventes</small>
                  <span className="sr-only"> : en cours</span>
                </span>
              </li>
            </ul>
            <div className="cta">
              <Link className="explore" href={routes.devis}>
                <span className="lbl">Faire étudier cette phase</span>
                <span className="arr">
                  <Icon name="arrow-sm" />
                </span>
              </Link>
            </div>
          </div>
          <div className="plan hi">
            <span className="flag">La phase la plus couverte</span>
            <span className="ph">Phase 3</span>
            <h3>Chantier</h3>
            <div className="cnt">
              <b>6</b>
              <span>garanties en cours</span>
            </div>
            <ul>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>DO</b> Dommages-ouvrage<small>Souscrite avant chantier</small>
                  <span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>CNR</b> Constructeur non réalisateur<span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>TRC</b> Tous risques chantier<small>Pendant les travaux</small>
                  <span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>RCMO</b> RC maître d'ouvrage<small>Pendant les travaux</small>
                  <span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>RC Pro</b> RC professionnelle<span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>GFA</b> Caution GFA<small>Jusqu'à l'achèvement</small>
                  <span className="sr-only"> : en cours</span>
                </span>
              </li>
            </ul>
            <div className="cta">
              <Link className="btn" href={routes.devis}>
                Demander une étude <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="plan">
            <span className="ph">Phase 4</span>
            <h3>Livraison et après</h3>
            <div className="cnt">
              <b>3</b>
              <span>garanties en cours</span>
            </div>
            <ul>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>DO</b> Dommages-ouvrage<small>10 ans après la réception</small>
                  <span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>CNR</b> Constructeur non réalisateur<span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>TRC</b> Tous risques chantier<span className="sr-only"> : non concernée</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>RCMO</b> RC maître d'ouvrage<span className="sr-only"> : non concernée</span>
                </span>
              </li>
              <li className="on">
                <i aria-hidden="true">
                  <Icon name="check" />
                </i>
                <span>
                  <b>RC Pro</b> RC professionnelle<span className="sr-only"> : en cours</span>
                </span>
              </li>
              <li className="off">
                <i aria-hidden="true" />
                <span>
                  <b>GFA</b> Caution GFA<span className="sr-only"> : non concernée</span>
                </span>
              </li>
            </ul>
            <div className="cta">
              <Link className="explore" href={routes.devis}>
                <span className="lbl">Faire étudier cette phase</span>
                <span className="arr">
                  <Icon name="arrow-sm" />
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div className="legend">
          <span>
            <i>
              <Icon name="check" />
            </i>
            En cours pendant la phase
          </span>
          <span className="t">
            <i>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5V12l3 2" />
              </svg>
            </i>
            À souscrire avant le chantier
          </span>
        </div>
      </div>
    </section>
  );
}
