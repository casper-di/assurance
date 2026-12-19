import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function PromoteurQuestions() {
  return (
    <section aria-labelledby="h-q" className="sec prq">
      <div className="shell cols">
        <div style={{ gridColumn: "1 / span 4" }}>
          <h2 id="h-q">Les questions des promoteurs</h2>
          <div style={{ marginTop: "28px" }}>
            <Link className="explore" href={routes.faq}>
              <span className="lbl">Toutes les questions</span>
              <span className="arr">
                <Icon name="arrow-sm" />
              </span>
            </Link>
          </div>
        </div>
        <div style={{ gridColumn: "5 / span 8" }}>
          <details className="acc" open>
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Quelles garanties prévoir pour une opération de promotion ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                En général : la RC Pro pour l'activité, la GFA avant les ventes, la DO et la CNR avant le chantier, la
                TRC et la RCMO pendant les travaux. Le placement exact dépend de votre montage et se valide avec le
                cabinet.
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Faut-il une CNR en plus de la dommages-ouvrage ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                [Réponse à rédiger avec le cabinet.]
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Quand demander la GFA par rapport aux réservations ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                Avant les premières signatures de VEFA. [Délais d'instruction à préciser par le cabinet.]
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Que se passe-t-il si une entreprise n'a pas de décennale valide ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                [Réponse à rédiger avec le cabinet.]
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
