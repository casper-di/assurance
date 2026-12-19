import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GfaTeaser() {
  return (
    <section
      className="ra12"
      id="gfa"
      aria-labelledby="h-gfa"
      style={{ background: "#FFF", padding: "104px 0 112px", borderBottom: "1px solid #E5E4E4" }}
    >
      <div className="shell">
        <div className="g12" style={{ alignItems: "stretch" }}>
          <div style={{ gridColumn: "1 / span 6", gridRow: "1", paddingTop: "8px" }}>
            <h2 id="h-gfa" className="ra13 t-h2" style={{ color: "#002934" }}>
              Vous vendez sur plan ?<br />
              <span style={{ fontWeight: "300" }}>Le notaire vous demandera une GFA.</span>
            </h2>
            <p className="ra14 t-lead" style={{ marginTop: "28px", maxWidth: "600px", color: "#000" }}>
              Avant de signer une vente en VEFA, il vous faut une garantie financière d'achèvement. Ce n'est pas une
              assurance : c'est une caution, délivrée pour ce chantier uniquement, et valable quelques mois. Nous
              montons le dossier avec vous.
            </p>
            <dl
              className="ra15"
              style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: "40px" }}
            >
              <div style={{ padding: "14px 0 16px", borderTop: "1px solid #000" }}>
                <dt className="ra16" style={{ font: "600 13px/1.2 Montserrat,Arial,sans-serif", color: "#7A6224" }}>
                  C'est
                </dt>
                <dd
                  className="ra17"
                  style={{ marginTop: "6px", fontSize: "16px", lineHeight: "1.45", fontWeight: "500" }}
                >
                  Une caution, pas une assurance
                </dd>
              </div>
              <div style={{ padding: "14px 0 16px", borderTop: "1px solid #000" }}>
                <dt className="ra18" style={{ font: "600 13px/1.2 Montserrat,Arial,sans-serif", color: "#7A6224" }}>
                  Pour
                </dt>
                <dd
                  className="ra19"
                  style={{ marginTop: "6px", fontSize: "16px", lineHeight: "1.45", fontWeight: "500" }}
                >
                  Un seul chantier, une seule fois
                </dd>
              </div>
              <div style={{ padding: "14px 0 16px", borderTop: "1px solid #000" }}>
                <dt className="ra20" style={{ font: "600 13px/1.2 Montserrat,Arial,sans-serif", color: "#7A6224" }}>
                  Durée
                </dt>
                <dd
                  className="ra21"
                  style={{ marginTop: "6px", fontSize: "16px", lineHeight: "1.45", fontWeight: "500" }}
                >
                  Quelques mois, jusqu'à l'achèvement
                </dd>
              </div>
              <div style={{ padding: "14px 0 16px", borderTop: "1px solid #000" }}>
                <dt className="ra22" style={{ font: "600 13px/1.2 Montserrat,Arial,sans-serif", color: "#7A6224" }}>
                  Ensuite
                </dt>
                <dd
                  className="ra23"
                  style={{ marginTop: "6px", fontSize: "16px", lineHeight: "1.45", fontWeight: "500" }}
                >
                  Vos assurances prennent le relais, 10 ans pour la dommages-ouvrage
                </dd>
              </div>
            </dl>
            <div className="gfa-acts" style={{ display: "flex", gap: "24px", alignItems: "center", marginTop: "40px" }}>
              <Link className="ra24 btn btn-primary" href={routes.devis}>
                Demander ma GFA <Icon name="arrow" />
              </Link>
              <a className="ra25 explore" href="#">
                <span className="lbl">Ce qu'il faut préparer</span>
                <span className="arr">
                  <Icon name="arrow-sm" />
                </span>
              </a>
            </div>
            <p className="ra26 t-cap" style={{ marginTop: "28px" }}>
              Formulation juridique (VEFA, attestation remise au notaire) à valider par le cabinet.
            </p>
          </div>
          <div style={{ gridColumn: "8 / span 5", gridRow: "1" }}>
            <Image
              className="ph"
              alt="Immeuble de logements en construction, structure en béton sous une grue"
              style={{ height: "100%", minHeight: "600px" }}
              src="/images/immeuble-de-logements-2.jpg"
              width={1000}
              height={1250}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
