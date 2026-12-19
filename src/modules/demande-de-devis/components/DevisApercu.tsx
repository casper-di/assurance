import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function DevisApercu() {
  return (
    <section aria-labelledby="h-states" className="sec" style={{ background: "#F5F4F2" }}>
      <div className="shell">
        <h2 id="h-states" className="t-h3" style={{ fontWeight: "400" }}>
          Étape 2 et confirmation
        </h2>
        <div className="cols" style={{ marginTop: "32px", alignItems: "stretch" }}>
          <div style={{ gridColumn: "1 / span 7" }}>
            <div style={{ border: "1px solid #BFBFBF", borderRadius: "12px", padding: "32px", background: "#FFF" }}>
              <p className="state">État : étape 2</p>
              <div className="prog" aria-hidden="true" style={{ marginTop: "20px" }}>
                <i className="on" />
                <i className="on" />
                <i />
              </div>
              <h3 className="t-h3" style={{ marginTop: "20px", fontWeight: "400" }}>
                Ce que vous recherchez
              </h3>
              <p className="t-cap" style={{ marginTop: "8px" }}>
                Pré-coché depuis la fiche Dommages-ouvrage. Modifiez si besoin.
              </p>
              <p className="t-label" style={{ marginTop: "20px", color: "#002934" }}>
                Assurances
              </p>
              <div>
                <label
                  className="chk"
                  style={{ minHeight: "44px", alignItems: "center", borderTop: "1px solid #E5E4E4", padding: "8px 0" }}
                >
                  <input type="checkbox" defaultChecked id="fld-2" /> <span>Dommages-ouvrage (DO)</span>
                </label>
                <label
                  className="chk"
                  style={{ minHeight: "44px", alignItems: "center", borderTop: "1px solid #E5E4E4", padding: "8px 0" }}
                >
                  <input type="checkbox" id="fld-3" /> <span>Constructeur non réalisateur (CNR)</span>
                </label>
                <label
                  className="chk"
                  style={{ minHeight: "44px", alignItems: "center", borderTop: "1px solid #E5E4E4", padding: "8px 0" }}
                >
                  <input type="checkbox" id="fld-4" /> <span>Tous risques chantier (TRC)</span>
                </label>
                <label
                  className="chk"
                  style={{ minHeight: "44px", alignItems: "center", borderTop: "1px solid #E5E4E4", padding: "8px 0" }}
                >
                  <input type="checkbox" id="fld-5" /> <span>RC maître d'ouvrage (RCMO)</span>
                </label>
                <label
                  className="chk"
                  style={{ minHeight: "44px", alignItems: "center", borderTop: "1px solid #E5E4E4", padding: "8px 0" }}
                >
                  <input type="checkbox" id="fld-6" /> <span>RC Pro</span>
                </label>
              </div>
              <p className="t-label" style={{ marginTop: "20px", color: "#002934" }}>
                Caution
              </p>
              <div>
                <label
                  className="chk"
                  style={{ minHeight: "44px", alignItems: "center", borderTop: "1px solid #E5E4E4", padding: "8px 0" }}
                >
                  <input type="checkbox" id="fld-7" /> <span>Garantie financière d'achèvement (GFA)</span>
                </label>
              </div>
              <div style={{ marginTop: "12px" }}>
                <label
                  className="chk"
                  style={{ minHeight: "44px", alignItems: "center", borderTop: "1px solid #E5E4E4", padding: "8px 0" }}
                >
                  <input type="checkbox" id="fld-8" /> <span>Je ne sais pas, conseillez-moi</span>
                </label>
              </div>{" "}
              <label className="fld" style={{ marginTop: "20px" }}>
                <span className="l">
                  Votre opération en quelques mots <em>(facultatif)</em>
                </span>
                <textarea
                  className="inp"
                  placeholder="Localisation, nombre de logements, calendrier"
                  id="fld-9"
                ></textarea>
              </label>{" "}
              <div
                className="acts"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "24px",
                  gap: "16px",
                }}
              >
                <a
                  className="ulink"
                  href="#"
                  style={{ minHeight: "44px", display: "inline-flex", alignItems: "center" }}
                >
                  Revenir à l'étape 1
                </a>
                <a className="btn btn-primary" href="#">
                  Continuer vers l'étape 3 <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
          <div style={{ gridColumn: "8 / span 5" }}>
            <div style={{ borderRadius: "12px", padding: "32px", background: "#DBE8EF", height: "100%" }}>
              <p className="state" style={{ borderColor: "#002934", color: "#002934" }}>
                État : demande envoyée
              </p>{" "}
              <span className="ico yes" style={{ width: "56px", height: "56px", marginTop: "28px", display: "flex" }}>
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M2 7.5l3 3 7-7" />
                </svg>
              </span>{" "}
              <h3 className="t-h2" style={{ marginTop: "24px", color: "#002934" }}>
                Demande envoyée
              </h3>
              <p className="t-lead" style={{ marginTop: "16px" }}>
                Le cabinet vous rappelle [délai à confirmer] au numéro indiqué.
              </p>
              <h4 className="t-label" style={{ marginTop: "32px", color: "#002934" }}>
                En attendant, vous pouvez préparer
              </h4>
              <ul style={{ marginTop: "8px" }}>
                <li
                  style={{ display: "flex", gap: "12px", padding: "12px 0", borderTop: "1px solid rgba(0,41,52,.25)" }}
                >
                  <span className="box" aria-hidden="true" />
                  <span className="t-body">Le permis de construire</span>
                </li>
                <li
                  style={{ display: "flex", gap: "12px", padding: "12px 0", borderTop: "1px solid rgba(0,41,52,.25)" }}
                >
                  <span className="box" aria-hidden="true" />
                  <span className="t-body">Le coût prévisionnel des travaux</span>
                </li>
                <li
                  style={{ display: "flex", gap: "12px", padding: "12px 0", borderTop: "1px solid rgba(0,41,52,.25)" }}
                >
                  <span className="box" aria-hidden="true" />
                  <span className="t-body">La liste des entreprises et leurs attestations</span>
                </li>
              </ul>
              <div style={{ marginTop: "28px" }}>
                <Link className="explore" href={routes.accueil}>
                  <span className="lbl">Revenir à l'accueil</span>
                  <span className="arr">
                    <Icon name="arrow-sm" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
