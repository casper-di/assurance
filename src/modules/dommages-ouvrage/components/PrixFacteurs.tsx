import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function PrixFacteurs() {
  return (
    <section hidden>
      <div>
        <div>
          <h2>Ce qui fait varier le prix d'une dommages-ouvrage</h2>
          <div style={{ gridColumn: "9 / span 4" }}>
            <p className="t-body" style={{ color: "#333" }}>
              Aucun tarif n'est affiché : la prime se calcule après l'étude du dossier.
            </p>
            <div style={{ marginTop: "16px" }}>
              <Link className="explore" href={routes.devis}>
                <span className="lbl">Faire étudier mon opération</span>
                <span className="arr">
                  <Icon name="arrow-sm" />
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div
          className="cols tri"
          style={{
            marginTop: "56px",
            gridTemplateColumns: "repeat(5,minmax(0,1fr))",
            columnGap: "0",
            borderTop: "1px solid #000",
            borderBottom: "1px solid #D9D9D9",
          }}
        >
          <div style={{ gridColumn: "span 1", padding: "28px 24px 8px", borderLeft: "1px solid #D9D9D9" }}>
            <h3 className="t-acc" style={{ fontSize: "21px" }}>
              Coût de construction
            </h3>
            <p className="t-body" style={{ marginTop: "12px", color: "#444" }}>
              La base du calcul.
            </p>
          </div>
          <div style={{ gridColumn: "span 1", padding: "28px 24px 8px", borderLeft: "1px solid #D9D9D9" }}>
            <h3 className="t-acc" style={{ fontSize: "21px" }}>
              Nature de l'ouvrage
            </h3>
            <p className="t-body" style={{ marginTop: "12px", color: "#444" }}>
              Neuf, rénovation lourde, usage.
            </p>
          </div>
          <div style={{ gridColumn: "span 1", padding: "28px 24px 8px", borderLeft: "1px solid #D9D9D9" }}>
            <h3 className="t-acc" style={{ fontSize: "21px" }}>
              Sol et techniques
            </h3>
            <p className="t-body" style={{ marginTop: "12px", color: "#444" }}>
              Étude de sol, procédés employés.
            </p>
          </div>
          <div style={{ gridColumn: "span 1", padding: "28px 24px 8px", borderLeft: "1px solid #D9D9D9" }}>
            <h3 className="t-acc" style={{ fontSize: "21px" }}>
              Entreprises
            </h3>
            <p className="t-body" style={{ marginTop: "12px", color: "#444" }}>
              Attestations décennales valides.
            </p>
          </div>
          <div style={{ gridColumn: "span 1", padding: "28px 24px 8px", borderLeft: "1px solid #D9D9D9" }}>
            <h3 className="t-acc" style={{ fontSize: "21px" }}>
              Contrôle technique
            </h3>
            <p className="t-body" style={{ marginTop: "12px", color: "#444" }}>
              [Rôle à valider par le cabinet.]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
