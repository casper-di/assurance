import Image from "next/image";

export function SinistreEtapes() {
  return (
    <section aria-labelledby="h-cas" className="sec s-cont">
      <div className="shell">
        <div className="cols" style={{ alignItems: "end" }}>
          <h2 id="h-cas" className="t-h2" style={{ gridColumn: "1 / span 7" }}>
            Un sinistre après livraison, <span className="ac g">en trois temps</span>
          </h2>
          <p className="t-body" style={{ gridColumn: "9 / span 4", color: "#666" }}>
            Cas type à rédiger avec le cabinet, à partir d'un dossier réel anonymisé.
          </p>
        </div>
        <div className="cols tri" style={{ marginTop: "48px", alignItems: "start" }}>
          <div className="step" style={{ gridColumn: "1 / span 6" }}>
            <div className="zoom">
              <Image
                className="ph ph-h"
                alt="Immeubles de logements récents, balcons blancs et arbres en pied d'immeuble"
                style={{ height: "520px" }}
                src="/images/immeubles-de-logements-recents.jpg"
                width={1280}
                height={862}
              />
            </div>
            <p style={{ font: "300 56px/1 Montserrat,Arial,sans-serif", color: "#7A6224", marginTop: "28px" }}>1</p>
            <h3 className="t-h3" style={{ marginTop: "12px", fontWeight: "400" }}>
              La livraison, puis le premier signalement
            </h3>
            <p className="t-lead" style={{ marginTop: "12px", color: "#333", maxWidth: "520px" }}>
              [Six mois après la réception, les occupants signalent des infiltrations. À rédiger avec le cabinet.]
            </p>
          </div>
          <div className="step" style={{ gridColumn: "7 / span 3" }}>
            <div className="zoom">
              <Image
                className="ph ph-h"
                alt="Parement de façade fissuré"
                style={{ height: "520px" }}
                src="/images/parement-de-facade-fissure.jpg"
                width={960}
                height={720}
              />
            </div>
            <p style={{ font: "300 56px/1 Montserrat,Arial,sans-serif", color: "#7A6224", marginTop: "24px" }}>2</p>
            <h3 className="t-acc" style={{ marginTop: "12px" }}>
              La déclaration à l'assureur
            </h3>
            <p className="t-body" style={{ marginTop: "10px", color: "#333" }}>
              Le maître d'ouvrage déclare le dommage ; un expert est désigné. [Délais à préciser.]
            </p>
          </div>
          <div className="step" style={{ gridColumn: "10 / span 3" }}>
            <div className="zoom">
              <Image
                className="ph ph-h"
                alt="Immeuble entièrement couvert d'échafaudages et de filets pendant des travaux"
                style={{ height: "520px" }}
                src="/images/immeuble-entierement-couvert.jpg"
                width={1280}
                height={854}
              />
            </div>
            <p style={{ font: "300 56px/1 Montserrat,Arial,sans-serif", color: "#7A6224", marginTop: "24px" }}>3</p>
            <h3 className="t-acc" style={{ marginTop: "12px" }}>
              La réparation, préfinancée
            </h3>
            <p className="t-body" style={{ marginTop: "10px", color: "#333" }}>
              L'assureur paie les travaux, puis se retourne contre les responsables.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
