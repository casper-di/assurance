export function FicheIdentite() {
  return (
    <section aria-labelledby="h-id" className="sec cb4">
      <div className="shell cols" style={{ alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 4" }}>
          <h2 id="h-id" className="big">
            Fiche d'identité du cabinet
          </h2>
          <p className="t-body" style={{ marginTop: "20px", color: "var(--mute)" }}>
            Chaque mention se vérifie auprès de l'organisme concerné.
          </p>
        </div>
        <dl className="spec" style={{ gridColumn: "6 / span 7", margin: "0" }}>
          <div>
            <dt>Raison sociale</dt>
            <dd>[Raison sociale]</dd>
            <span />
          </div>
          <div>
            <dt>Statut d'intermédiaire</dt>
            <dd>[Courtier, à valider]</dd>
            <span />
          </div>
          <div>
            <dt>Immatriculation ORIAS</dt>
            <dd>[N° à compléter]</dd>
            <span>
              <a href="https://www.orias.fr" target="_blank" rel="noopener">
                Vérifier sur orias.fr
              </a>
            </span>
          </div>
          <div>
            <dt>Assurance RC professionnelle</dt>
            <dd>[Assureur et n° de contrat]</dd>
            <span />
          </div>
          <div>
            <dt>Autorité de contrôle</dt>
            <dd>ACPR, 4 place de Budapest, Paris</dd>
            <span>
              <a href="https://acpr.banque-france.fr" target="_blank" rel="noopener">
                acpr.banque-france.fr
              </a>
            </span>
          </div>
          <div>
            <dt>Médiateur</dt>
            <dd>[Médiateur à compléter]</dd>
            <span />
          </div>
          <div>
            <dt>Réclamations</dt>
            <dd>[Adresse dédiée à compléter]</dd>
            <span />
          </div>
        </dl>
      </div>
    </section>
  );
}
