import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function Interlocuteur() {
  return (
    <section aria-labelledby="h-who" className="sec cb2">
      <div className="shell">
        <div className="card">
          <div className="slot">
            <span aria-hidden="true">[P N]</span>
          </div>
          <div className="tx">
            <h2 id="h-who" className="big">
              Votre interlocuteur
            </h2>
            <p className="who">[Prénom Nom]</p>
            <p className="role">[Fonction, années d'expérience à valider]</p>
            <p className="body">
              Il suit votre dossier de la première question jusqu'à la proposition, puis pendant la vie du contrat.
              [Texte à valider]
            </p>
            <div className="acts">
              <a className="call-a lt" href="tel:+33100000001">
                <span className="disk">
                  <Icon name="phone" />
                </span>
                <span className="tx">
                  <span className="k">Ligne directe</span>
                  <span className="v">[01 00 00 00 01]</span>
                </span>
              </a>
              <Link className="explore" href={routes.contact}>
                <span className="lbl">Prendre rendez-vous</span>
                <span className="arr">
                  <Icon name="arrow-sm" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
