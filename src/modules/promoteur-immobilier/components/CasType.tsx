import Image from "next/image";

export function CasType() {
  return (
    <section aria-labelledby="h-cas" className="sec prc" style={{ paddingTop: "0" }}>
      <div className="shell">
        <div className="stage">
          <Image
            alt="Rue au crépuscule, immeuble neuf en fin de chantier derrière les palissades"
            src="/images/rue-au-crepuscule-immeuble-neuf.jpg"
            width={1280}
            height={848}
          />{" "}
          <div className="float">
            <h2 id="h-cas" style={{ fontSize: "34px", marginBottom: "16px" }}>
              Un cas type
            </h2>
            <p className="q">
              [Programme de logements collectifs, vente en VEFA : la GFA obtenue avant les premières signatures, la DO
              et la CNR souscrites avant l'ouverture du chantier.]
            </p>{" "}
            <span className="chips">
              <span className="chip">VEFA</span>
              <span className="chip">GFA</span>
              <span className="chip">DO</span>
              <span className="chip">CNR</span>
            </span>{" "}
            <p className="n">
              Cas à rédiger avec le cabinet, à partir d'une opération réelle et avec l'accord du client.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
