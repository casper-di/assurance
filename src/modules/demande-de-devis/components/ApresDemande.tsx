export function ApresDemande() {
  return (
    <section aria-labelledby="h-next" className="sec vn">
      <div className="shell cols" style={{ alignItems: "start" }}>
        <div style={{ gridColumn: "1 / span 5" }}>
          <h2 id="h-next" className="t-h2">
            Ce qui se passe après votre demande
          </h2>
          <p className="t-lead" style={{ marginTop: "20px", color: "var(--muted)", maxWidth: "440px" }}>
            Quatre temps, du formulaire à votre décision. Vous savez à chaque étape qui agit.
          </p>
        </div>
        <div className="spec" style={{ gridColumn: "7 / span 6" }}>
          <div className="r">
            <span className="n" aria-hidden="true">
              01
            </span>
            <div>
              <h3>Vous décrivez l'opération</h3>
              <p>Trois étapes, environ deux minutes [à valider].</p>
            </div>
            <span className="who">Vous</span>
          </div>
          <div className="r">
            <span className="n" aria-hidden="true">
              02
            </span>
            <div>
              <h3>Le cabinet vous rappelle</h3>
              <p>Pour préciser les besoins et les pièces à préparer. [Délai à confirmer]</p>
            </div>
            <span className="who">Le cabinet</span>
          </div>
          <div className="r">
            <span className="n" aria-hidden="true">
              03
            </span>
            <div>
              <h3>Vous recevez une proposition</h3>
              <p>Les options et leurs conditions, garantie par garantie.</p>
            </div>
            <span className="who">Le cabinet</span>
          </div>
          <div className="r">
            <span className="n" aria-hidden="true">
              04
            </span>
            <div>
              <h3>Vous décidez</h3>
              <p>Rien n'est souscrit sans votre accord.</p>
            </div>
            <span className="who">Vous</span>
          </div>
        </div>
      </div>
    </section>
  );
}
