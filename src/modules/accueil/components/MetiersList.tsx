import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function MetiersList() {
  return (
    <section
      id="metiers"
      aria-labelledby="h-met"
      className="ra50 shell"
      style={{ paddingTop: "128px", paddingBottom: "120px" }}
    >
      <div className="g12" style={{ marginBottom: "56px" }}>
        <div style={{ gridColumn: "1 / span 8" }}>
          <h2 id="h-met" className="ra51 t-h2">
            Des garanties étudiées selon votre activité.
          </h2>
        </div>
      </div>
      <article
        className="ra52"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) calc(50% - 12px)",
          columnGap: "24px",
          padding: "24px 0",
          borderTop: "1px solid #BFBFBF",
        }}
      >
        <div
          className="met-tx"
          style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "400px" }}
        >
          <div>
            <h3 className="ra53 t-h3">Promoteurs immobiliers</h3>
            <p className="ra54 t-body muted" style={{ marginTop: "20px", maxWidth: "420px" }}>
              Les garanties d'une opération de promotion, étudiées ensemble avec un interlocuteur unique : de la GFA à
              la livraison. [Texte à valider]
            </p>
            <ul
              className="ra55"
              style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}
              aria-label="Garanties concernées"
            >
              <li className="tag">GFA</li>
              <li className="tag">Dommages-ouvrage</li>
              <li className="tag">CNR</li>
              <li className="tag">TRC</li>
              <li className="tag">RCMO</li>
            </ul>
          </div>
          <div className="ra56">
            <Link className="explore" href={routes.promoteur}>
              <span className="lbl">Assurances pour promoteurs</span>
              <span className="arr">
                <Icon name="arrow-sm" />
              </span>
            </Link>
          </div>
        </div>
        <div className="zoom">
          <Image
            className="met-ph ra57 ph"
            alt="Structure en béton d'un immeuble en construction, nacelle de levage et filets de sécurité"
            style={{ height: "400px", borderRadius: "0" }}
            src="/images/photo-2.jpg"
            width={1000}
            height={1074}
          />
        </div>
      </article>
      <article
        className="met-row"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) calc(50% - 12px)",
          columnGap: "24px",
          padding: "24px 0",
          borderTop: "1px solid #BFBFBF",
        }}
      >
        <div
          className="met-tx"
          style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "400px" }}
        >
          <div>
            <h3 className="ra58 t-h3">Marchands de biens</h3>
            <p className="ra59 t-body muted" style={{ marginTop: "20px", maxWidth: "420px" }}>
              Opérations de rénovation ou de revente : dommages-ouvrage, CNR et responsabilité civile professionnelle
              selon la nature des travaux. [Texte à valider]
            </p>
            <ul
              className="ra60"
              style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}
              aria-label="Garanties concernées"
            >
              <li className="tag">Dommages-ouvrage</li>
              <li className="tag">CNR</li>
              <li className="tag">RC Pro</li>
            </ul>
          </div>
          <div className="ra61">
            <Link className="explore" href={routes.metiers}>
              <span className="lbl">Assurances pour marchands de biens</span>
              <span className="arr">
                <Icon name="arrow-sm" />
              </span>
            </Link>
          </div>
        </div>
        <div className="zoom">
          <Image
            className="met-ph ra62 ph"
            alt="Rez-de-chaussée d'un immeuble résidentiel à bardage bois"
            style={{ height: "400px", borderRadius: "0" }}
            src="/images/photo-3.jpg"
            width={1600}
            height={1200}
          />
        </div>
      </article>
      <article
        className="met-row"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) calc(50% - 12px)",
          columnGap: "24px",
          padding: "24px 0",
          borderTop: "1px solid #BFBFBF",
        }}
      >
        <div
          className="met-tx"
          style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "400px" }}
        >
          <div>
            <h3 className="ra63 t-h3">Maîtres d'ouvrage et lotisseurs</h3>
            <p className="ra64 t-body muted" style={{ marginTop: "20px", maxWidth: "420px" }}>
              Construction pour compte propre ou aménagement de terrains : les garanties de chantier et de
              responsabilité à prévoir. [Texte à valider]
            </p>
            <ul
              className="ra65"
              style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}
              aria-label="Garanties concernées"
            >
              <li className="tag">Dommages-ouvrage</li>
              <li className="tag">TRC</li>
              <li className="tag">RCMO</li>
              <li className="tag">RC Pro</li>
            </ul>
          </div>
          <div className="ra66">
            <Link className="explore" href={routes.metiers}>
              <span className="lbl">Assurances maître d'ouvrage</span>
              <span className="arr">
                <Icon name="arrow-sm" />
              </span>
            </Link>
          </div>
        </div>
        <div className="zoom">
          <Image
            className="met-ph ph"
            alt="Immeuble en structure bois et béton en cours de construction dans une rue"
            style={{ height: "400px", borderRadius: "0" }}
            src="/images/photo-4.jpg"
            width={1600}
            height={906}
          />
        </div>
      </article>
      <div
        className="ra67"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
          paddingTop: "24px",
          borderTop: "1px solid #BFBFBF",
        }}
      >
        <p className="t-body">Autres profils :</p>
        <Link className="tag" href={routes.metiers}>
          AMO
        </Link>
        <Link className="tag" href={routes.metiers}>
          Entreprises de construction
        </Link>
        <Link className="tag" href={routes.metiers}>
          Investisseurs
        </Link>
        <span className="t-cap">[Pages à confirmer]</span>
      </div>
    </section>
  );
}
