import Image from "next/image";

export function Parcours() {
  return (
    <section aria-labelledby="h-jr" className="sec prp">
      <div className="shell">
        <div className="cols" style={{ alignItems: "end" }}>
          <h2 id="h-jr" style={{ gridColumn: "1 / span 7" }}>
            Le parcours d'une promotion, et ses garanties
          </h2>
          <p className="t-body note" style={{ gridColumn: "9 / span 4" }}>
            Placement indicatif, à valider avec le cabinet selon votre montage.
          </p>
        </div>
        <div className="wrap2">
          <div className="pic">
            <Image
              alt="Immeuble de logements sous échafaudages, grue rouge au-dessus du chantier"
              src="/images/immeuble-de-logements-3.jpg"
              width={1280}
              height={854}
            />
          </div>
          <ol aria-label="Étapes de l'opération">
            <li className="">
              <span className="n" aria-hidden="true">
                1
              </span>
              <div>
                <h3>Terrain</h3>
                <p>RC Pro, pour toute l'activité.</p>
              </div>
              <span className="chips">
                <span className="chip">RC Pro</span>
              </span>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                2
              </span>
              <div>
                <h3>Permis</h3>
                <p>RC Pro, pour toute l'activité.</p>
              </div>
              <span className="chips">
                <span className="chip">RC Pro</span>
              </span>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                3
              </span>
              <div>
                <h3>Lancement des ventes</h3>
                <p>La GFA, obtenue avant les premières signatures.</p>
              </div>
              <span className="chips">
                <span className="chip">GFA</span>
              </span>
            </li>
            <li className="hi">
              <span className="n" aria-hidden="true">
                4
              </span>
              <div>
                <h3>Chantier</h3>
                <p>DO et CNR souscrites avant l'ouverture du chantier ; TRC et RCMO pendant les travaux.</p>
              </div>
              <span className="chips">
                <span className="chip">DO</span>
                <span className="chip">CNR</span>
                <span className="chip">TRC</span>
                <span className="chip">RCMO</span>
              </span>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                5
              </span>
              <div>
                <h3>Livraison</h3>
                <p>La réception des travaux fait partir les 10 ans de la DO.</p>
              </div>
              <span className="chips">
                <span className="chip">DO</span>
                <span className="chip">CNR</span>
              </span>
            </li>
            <li className="">
              <span className="n" aria-hidden="true">
                6
              </span>
              <div>
                <h3>10 ans après</h3>
                <p>DO et CNR jusqu'au terme des 10 ans.</p>
              </div>
              <span className="chips">
                <span className="chip">DO</span>
                <span className="chip">CNR</span>
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
