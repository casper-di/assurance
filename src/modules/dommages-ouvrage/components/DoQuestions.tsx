import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function DoQuestions() {
  return (
    <section aria-labelledby="h-faq" className="sec">
      <div className="shell cols">
        <div style={{ gridColumn: "1 / span 4" }}>
          <h2 id="h-faq" className="t-h2">
            Questions sur la dommages-ouvrage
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
              <span className="t-acc">L'assurance dommages-ouvrage est-elle obligatoire ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                Oui. Le maître d'ouvrage doit la souscrire avant l'ouverture du chantier (article L242-1 du Code des
                assurances). [Cas particuliers à préciser par le cabinet.]
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Combien coûte une assurance dommages-ouvrage ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                Le prix dépend du coût de construction, de la nature de l'ouvrage et des garanties des entreprises. Le
                cabinet vous donne une proposition après étude du dossier.
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Quelle différence entre dommages-ouvrage et garantie décennale ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                La décennale couvre la responsabilité de chaque entreprise. La dommages-ouvrage protège le maître
                d'ouvrage : elle paie d'abord les réparations, puis se retourne contre les responsables.
              </p>
            </div>
          </details>
          <details className="acc">
            <summary>
              <span className="pm" aria-hidden="true" />
              <span className="t-acc">Combien de temps dure la garantie ?</span>
            </summary>
            <div className="body">
              <p className="t-body" style={{ maxWidth: "720px" }}>
                Dix ans à partir de la réception des travaux. [Couverture avant réception à préciser par le cabinet.]
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
