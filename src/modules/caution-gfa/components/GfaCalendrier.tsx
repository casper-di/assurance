import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GfaCalendrier() {
  return (
    <section aria-labelledby="h-cal" className="sec chap">
      <div className="shell">
        <div className="cols" style={{ alignItems: "end" }}>
          <h2 id="h-cal" className="t-h2" style={{ gridColumn: "1 / span 6", color: "#FFF" }}>
            Le calendrier type <span className="ac">d'un dossier GFA</span>
          </h2>
          <p className="t-lead" style={{ gridColumn: "8 / span 5", color: "var(--on-ocean)" }}>
            Cinq étapes avant votre première signature chez le notaire. Pour chacune : qui agit et ce que vous obtenez.
            Durées à préciser par le cabinet.
          </p>
        </div>
        <ol className="plan">
          <li className="on">
            <div className="nd">
              <span className="n" aria-hidden="true">
                01
              </span>
            </div>
            <div>
              <h3>Premier échange</h3>
              <p>Vous présentez l'opération et le calendrier des ventes.</p>
              <dl>
                <div>
                  <dt>Qui agit</dt>
                  <dd>Vous et le cabinet</dd>
                </div>
                <div>
                  <dt>Vous obtenez</dt>
                  <dd>La liste des pièces à réunir</dd>
                </div>
              </dl>
            </div>
          </li>
          <li>
            <div className="nd">
              <span className="n" aria-hidden="true">
                02
              </span>
            </div>
            <div>
              <h3>Dossier complet</h3>
              <p>Vous envoyez les pièces ; le cabinet vérifie qu'il ne manque rien.</p>
              <dl>
                <div>
                  <dt>Qui agit</dt>
                  <dd>Vous, puis le cabinet</dd>
                </div>
                <div>
                  <dt>Vous obtenez</dt>
                  <dd>Un dossier transmis au garant</dd>
                </div>
              </dl>
            </div>
          </li>
          <li>
            <div className="nd">
              <span className="n" aria-hidden="true">
                03
              </span>
            </div>
            <div>
              <h3>Étude par le garant</h3>
              <p>Une banque ou un assureur caution étudie le dossier. [Délai à valider]</p>
              <dl>
                <div>
                  <dt>Qui agit</dt>
                  <dd>Le garant</dd>
                </div>
                <div>
                  <dt>Vous obtenez</dt>
                  <dd>Sa réponse et ses conditions</dd>
                </div>
              </dl>
            </div>
          </li>
          <li>
            <div className="nd">
              <span className="n" aria-hidden="true">
                04
              </span>
            </div>
            <div>
              <h3>Attestation émise</h3>
              <p>La garantie est délivrée pour ce chantier.</p>
              <dl>
                <div>
                  <dt>Qui agit</dt>
                  <dd>Le garant</dd>
                </div>
                <div>
                  <dt>Vous obtenez</dt>
                  <dd>L'attestation de GFA</dd>
                </div>
              </dl>
            </div>
          </li>
          <li className="end">
            <div className="nd">
              <span className="n" aria-hidden="true">
                05
              </span>
            </div>
            <div>
              <h3>Remise au notaire</h3>
              <p>Le notaire peut signer les ventes en VEFA.</p>
              <dl>
                <div>
                  <dt>Qui agit</dt>
                  <dd>Le notaire</dd>
                </div>
                <div>
                  <dt>Vous obtenez</dt>
                  <dd>Les premières signatures</dd>
                </div>
              </dl>
            </div>
          </li>
        </ol>
        <div className="goal">
          <p>
            <i aria-hidden="true" />
            Au bout du parcours : votre première vente en VEFA peut être signée.
          </p>
          <Link className="btn btn-light" href={routes.devis}>
            Démarrer mon dossier <Icon name="arrow" />
          </Link>
        </div>
        <div hidden>
          <ol className="rows" style={{ marginTop: "40px" }}>
            <li className="on">
              <span className="n" aria-hidden="true">
                01
              </span>
              <div>
                <h3>Premier échange</h3>
                <p>Vous présentez l'opération et le calendrier des ventes.</p>
              </div>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                02
              </span>
              <div>
                <h3>Dossier complet</h3>
                <p>Vous envoyez les pièces ; le cabinet vérifie qu'il ne manque rien.</p>
              </div>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                03
              </span>
              <div>
                <h3>Étude par le garant</h3>
                <p>Une banque ou un assureur caution étudie le dossier. [Délai à valider]</p>
              </div>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                04
              </span>
              <div>
                <h3>Attestation émise</h3>
                <p>La garantie est délivrée pour ce chantier.</p>
              </div>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                05
              </span>
              <div>
                <h3>Remise au notaire</h3>
                <p>Le notaire peut signer les ventes en VEFA.</p>
              </div>
            </li>
          </ol>
          <div
            className="acts"
            style={{ display: "flex", gap: "16px", alignItems: "center", marginTop: "36px", flexWrap: "wrap" }}
          >
            <Link className="btn btn-light" href={routes.devis}>
              Démarrer mon dossier <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
