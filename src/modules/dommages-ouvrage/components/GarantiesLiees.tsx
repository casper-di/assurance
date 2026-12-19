import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GarantiesLiees() {
  return (
    <section aria-labelledby="h-rel" style={{ background: "#FFF", padding: "52px 0" }}>
      <div className="shell">
        <h2 id="h-rel" className="t-h3" style={{ color: "#002934", fontWeight: "500" }}>
          Souvent étudiées avec la dommages-ouvrage
        </h2>
        <div className="cols" style={{ marginTop: "24px" }}>
          <div className="rd4" style={{ gridColumn: "1 / span 6" }}>
            <Link
              className="rd5 zoom rel-card"
              style={{
                display: "grid",
                gridTemplateColumns: "260px 1fr",
                color: "inherit",
                textDecoration: "none",
                borderRadius: "20px",
                overflow: "hidden",
                background: "#FFF",
                border: "1px solid #D9D9D9",
                minHeight: "216px",
              }}
              href={routes.garanties}
            >
              <Image
                className="rd6 ph"
                alt="Grue au-dessus d'un immeuble en construction"
                style={{ height: "216px", minHeight: "100%", borderRadius: "0" }}
                src="/images/photo-5.jpg"
                width={1600}
                height={2400}
              />
              <div className="rd7" style={{ padding: "24px 28px", display: "flex", flexDirection: "column" }}>
                <h3 className="t-h3" style={{ color: "#002934" }}>
                  Constructeur non réalisateur (CNR)
                </h3>
                <p className="rd8 t-body" style={{ marginTop: "8px", color: "#333" }}>
                  La décennale du promoteur qui vend ce qu'il fait construire.
                </p>
                <div className="rd9" style={{ marginTop: "auto", paddingTop: "14px" }}>
                  <span className="explore">
                    <span className="lbl">Lire la fiche CNR</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          </div>
          <div style={{ gridColumn: "7 / span 6" }}>
            <Link
              className="rd10 zoom rel-card"
              style={{
                display: "grid",
                gridTemplateColumns: "260px 1fr",
                color: "inherit",
                textDecoration: "none",
                borderRadius: "20px",
                overflow: "hidden",
                background: "#FFF",
                border: "1px solid #D9D9D9",
                minHeight: "216px",
              }}
              href={routes.garanties}
            >
              <Image
                className="rd11 ph"
                alt="Façade sous échafaudage pendant les travaux"
                style={{ height: "216px", minHeight: "100%", borderRadius: "0" }}
                src="/images/immeuble-en-travaux.jpg"
                width={960}
                height={720}
              />
              <div className="rd12" style={{ padding: "24px 28px", display: "flex", flexDirection: "column" }}>
                <h3 className="t-h3" style={{ color: "#002934" }}>
                  Tous risques chantier (TRC)
                </h3>
                <p className="rd13 t-body" style={{ marginTop: "8px", color: "#333" }}>
                  Les dommages subis par l'ouvrage pendant les travaux.
                </p>
                <div className="rd14" style={{ marginTop: "auto", paddingTop: "14px" }}>
                  <span className="explore">
                    <span className="lbl">Lire la fiche TRC</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
