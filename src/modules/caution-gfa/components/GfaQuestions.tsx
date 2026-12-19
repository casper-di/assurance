import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GfaQuestions() {
  return (
    <section aria-labelledby="h-faq" className="sec">
      <div className="shell cols">
        <div style={{ gridColumn: "1 / span 4" }}>
          <h2 id="h-faq" className="t-h2">
            Questions sur la GFA
          </h2>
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
              <span className="t-acc">Qu'est-ce que la garantie financière d'achèvement ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                Une caution donnée par une banque ou un assureur : si le promoteur ne peut pas finir l'immeuble, le
                garant finance son achèvement pour les acquéreurs.
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">La GFA est-elle obligatoire en VEFA ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                Oui, le promoteur doit la fournir avant la signature d'une vente en l'état futur d'achèvement.
                [Référence légale à valider par le cabinet.]
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Qui délivre la GFA ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                Une banque ou une compagnie d'assurance qui se porte caution. [Partenaires du cabinet à préciser.]
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Quand la GFA prend-elle fin ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                À l'achèvement de l'immeuble, une fois celui-ci constaté. Les assurances construction prennent alors le
                relais.
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
