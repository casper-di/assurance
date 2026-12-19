export function Couverture() {
  return (
    <section aria-labelledby="h-cov" className="sec">
      <div className="shell">
        <div className="cols" style={{ alignItems: "end" }}>
          <h2 id="h-cov" className="t-h2" style={{ gridColumn: "1 / span 7" }}>
            Ce que couvre <span className="ac g">l'assurance dommages-ouvrage</span>
          </h2>
          <p className="t-body" style={{ gridColumn: "9 / span 4", color: "#333" }}>
            Six situations fréquentes après une livraison, et la garantie qui s'applique à chacune. Exemples à valider
            par le cabinet.
          </p>
        </div>
        <table className="cov" style={{ marginTop: "48px" }}>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Exemple</th>
              <th>Garantie</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="sit">Solidité de l'ouvrage</td>
              <td className="ex">Fissures traversantes sur un mur porteur, affaissement d'un plancher.</td>
              <td>
                <span className="stt in">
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
                  </svg>{" "}
                  Couvert par la DO
                </span>
              </td>
            </tr>
            <tr>
              <td className="sit">Usage impossible</td>
              <td className="ex">
                Infiltrations répétées par la toiture-terrasse qui rendent un logement inhabitable.
              </td>
              <td>
                <span className="stt in">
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
                  </svg>{" "}
                  Couvert par la DO
                </span>
              </td>
            </tr>
            <tr>
              <td className="sit">Équipement indissociable</td>
              <td className="ex">Canalisations noyées dans la dalle qui fuient et imposent de casser le sol.</td>
              <td>
                <span className="stt in">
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
                  </svg>{" "}
                  Couvert par la DO
                </span>
              </td>
            </tr>
            <tr>
              <td className="sit">Défaut d'aspect</td>
              <td className="ex">Enduit de teinte irrégulière, sans infiltration ni fissure.</td>
              <td>
                <span className="stt out">Hors DO</span>
                <span className="alt">Garantie de parfait achèvement, à signaler dans l'année</span>
              </td>
            </tr>
            <tr>
              <td className="sit">Équipement dissociable</td>
              <td className="ex">Volet roulant, porte intérieure ou robinetterie en panne.</td>
              <td>
                <span className="stt out">Hors DO</span>
                <span className="alt">Garantie de bon fonctionnement, 2 ans</span>
              </td>
            </tr>
            <tr>
              <td className="sit">Usure et entretien</td>
              <td className="ex">Joints de façade jamais refaits, gouttières bouchées.</td>
              <td>
                <span className="stt out">Hors DO</span>
                <span className="alt">Entretien à la charge du propriétaire</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
