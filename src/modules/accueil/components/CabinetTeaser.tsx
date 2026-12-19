import Image from "next/image";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";

export function CabinetTeaser() {
  return (
    <section
      id="cabinet"
      aria-labelledby="h-cab"
      className="ra27 shell"
      style={{ paddingTop: "128px", paddingBottom: "112px" }}
    >
      <div className="g12" style={{ alignItems: "stretch" }}>
        <div style={{ gridColumn: "1 / span 6", position: "relative" }}>
          {" "}
          <Image
            className="ra28 ph"
            alt="Immeuble résidentiel récent à façade courbe"
            style={{ height: "100%", minHeight: "560px" }}
            src="/images/immeuble-residentiel-recent.jpg"
            width={1600}
            height={1034}
          />{" "}
          <div
            className="ra29"
            style={{
              position: "absolute",
              left: "20px",
              right: "20px",
              bottom: "20px",
              background: "#FFF",
              borderRadius: "8px",
              padding: "16px",
              display: "grid",
              gridTemplateColumns: "64px 1fr auto",
              gap: "16px",
              alignItems: "center",
            }}
          >
            <div
              className="ra30"
              role="img"
              aria-label="Portrait à fournir"
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#F5F4F2",
                border: "1px dashed #BFBFBF",
              }}
            />
            <div>
              <p className="ra31" style={{ font: "500 16px/1.3 Montserrat,Arial,sans-serif" }}>
                [Prénom Nom]
              </p>
              <p className="ra32 sf" style={{ fontStyle: "italic", color: "#666", fontSize: "14px" }}>
                Votre interlocuteur, [fonction]
              </p>
            </div>
            <a className="call-a sm light" href="tel:+33100000000" aria-label="Appeler le cabinet : [01 00 00 00 00]">
              <span className="disk">
                <Icon name="phone" />
              </span>
              <span className="v">{brand.phone.display}</span>
            </a>
          </div>
        </div>
        <div style={{ gridColumn: "8 / span 5", display: "flex", flexDirection: "column" }}>
          <h2 id="h-cab" className="t-h2">
            Un cabinet dédié aux opérations immobilières.
          </h2>
          <p className="t-lead muted" style={{ marginTop: "20px" }}>
            [Deux phrases de présentation à rédiger avec le cabinet : origine, spécialité, façon de travailler.]
          </p>
          <div
            className="ra33"
            style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}
          >
            <div className="ra34" style={{ padding: "14px 0", borderTop: "1px solid #BFBFBF" }}>
              <p className="ra35" style={{ font: "300 36px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.03em" }}>
                [XX]<span style={{ fontSize: ".5em" }}> ans</span>
              </p>
              <p className="ra36 t-cap" style={{ marginTop: "8px" }}>
                d'expérience [à valider]
              </p>
            </div>
            <div className="ra37" style={{ padding: "14px 0", borderTop: "1px solid #BFBFBF" }}>
              <p className="ra38" style={{ font: "300 36px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.03em" }}>
                [XXX]<span style={{ fontSize: ".5em" }}>+</span>
              </p>
              <p className="ra39 t-cap" style={{ marginTop: "8px" }}>
                opérations [à valider]
              </p>
            </div>
            <div className="ra40" style={{ padding: "14px 0", borderTop: "1px solid #BFBFBF" }}>
              <p className="ra41" style={{ font: "300 36px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.03em" }}>
                [4,9]<span style={{ fontSize: ".5em" }}>/5</span>
              </p>
              <p className="ra42 t-cap" style={{ marginTop: "8px" }}>
                avis Google [à vérifier]
              </p>
            </div>
          </div>
          <p className="ra43 t-cap" style={{ marginTop: "28px", color: "#000" }}>
            Assureurs et garants partenaires [à valider]
          </p>
          <div
            className="ra44"
            style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}
          >
            <div
              className="ra45"
              style={{
                height: "72px",
                borderRadius: "8px",
                border: "1px dashed #BFBFBF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 12px",
                textAlign: "center",
                fontSize: "12px",
                lineHeight: "1.3",
                color: "#666",
              }}
            >
              [Logo assureur ou garant partenaire, avec autorisation]
            </div>
            <div
              className="ra46"
              style={{
                height: "72px",
                borderRadius: "8px",
                border: "1px dashed #BFBFBF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 12px",
                textAlign: "center",
                fontSize: "12px",
                lineHeight: "1.3",
                color: "#666",
              }}
            >
              [Logo assureur ou garant partenaire, avec autorisation]
            </div>
            <div
              className="ra47"
              style={{
                height: "72px",
                borderRadius: "8px",
                border: "1px dashed #BFBFBF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 12px",
                textAlign: "center",
                fontSize: "12px",
                lineHeight: "1.3",
                color: "#666",
              }}
            >
              [Logo assureur ou garant partenaire, avec autorisation]
            </div>
            <div
              className="ra48"
              style={{
                height: "72px",
                borderRadius: "8px",
                border: "1px dashed #BFBFBF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 12px",
                textAlign: "center",
                fontSize: "12px",
                lineHeight: "1.3",
                color: "#666",
              }}
            >
              [Logo assureur ou garant partenaire, avec autorisation]
            </div>
          </div>
          <p className="ra49 t-cap" style={{ marginTop: "20px" }}>
            Statut : [à valider], ORIAS n° [à compléter]
          </p>
        </div>
      </div>
    </section>
  );
}
