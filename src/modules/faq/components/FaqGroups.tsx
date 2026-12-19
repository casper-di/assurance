import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function FaqGroups() {
  return (
    <section aria-label="Questions par thème" className="sec fq2">
      <div className="shell">
        <div className="grp" id="t-do">
          <div>
            <h2>Dommages-ouvrage</h2>
            <span className="n">3 questions</span>
          </div>
          <div>
            <details className="acc" open>
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  L'assurance dommages-ouvrage est-elle obligatoire ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  Oui, pour le maître d'ouvrage, avant l'ouverture du chantier. [Cas particuliers à préciser.]
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.dommagesOuvrage}>
                    <span className="lbl">Lire la fiche DO</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Combien coûte une dommages-ouvrage ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  Le prix dépend du coût de construction, de l'ouvrage et des entreprises. Proposition après étude.
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.dommagesOuvrage}>
                    <span className="lbl">Lire la fiche DO</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Quelle différence avec la garantie décennale ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  La décennale couvre l'entreprise ; la DO préfinance les réparations pour le maître d'ouvrage.
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.dommagesOuvrage}>
                    <span className="lbl">Lire la fiche DO</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>
        <div className="grp" id="t-gfa">
          <div>
            <h2>Caution GFA</h2>
            <span className="n">2 questions</span>
          </div>
          <div>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Qu'est-ce que la GFA et quand faut-il la demander ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  Une caution exigée pour vendre en VEFA, à demander avant les premières signatures.
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.cautionGfa}>
                    <span className="lbl">Lire la fiche GFA</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Qui délivre la GFA ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  Une banque ou un assureur caution. [Partenaires à préciser.]
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.cautionGfa}>
                    <span className="lbl">Lire la fiche GFA</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>
        <div className="grp" id="t-delais">
          <div>
            <h2>Délais et pièces</h2>
            <span className="n">2 questions</span>
          </div>
          <div>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Quelles informations fournir pour une étude ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  Le permis, le coût des travaux, les entreprises et leurs attestations. [Liste à confirmer.]
                </p>
                <div style={{ marginTop: "14px" }}>
                  <a className="explore" href="#">
                    <span className="lbl">Voir les pièces</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </a>
                </div>
              </div>
            </details>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Combien de temps pour obtenir une réponse ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  [Délai à confirmer par le cabinet.]
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.devis}>
                    <span className="lbl">Demander une étude</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>
        <div className="grp" id="t-cabinet">
          <div>
            <h2>Le cabinet</h2>
            <span className="n">2 questions</span>
          </div>
          <div>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Intervenez-vous partout en France ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  [Zone d'intervention à confirmer.]
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.cabinet}>
                    <span className="lbl">Le cabinet</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
            <details className="acc">
              <summary>
                <span className="pm" aria-hidden="true" />
                <span className="t-acc" style={{ fontSize: "21px" }}>
                  Pouvez-vous intervenir sur une opération déjà lancée ?
                </span>
              </summary>
              <div className="body">
                <p className="t-body" style={{ maxWidth: "640px" }}>
                  [Réponse à rédiger avec le cabinet.]
                </p>
                <div style={{ marginTop: "14px" }}>
                  <Link className="explore" href={routes.cabinet}>
                    <span className="lbl">Le cabinet</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
