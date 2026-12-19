import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function DoHero() {
  return (
    <section aria-labelledby="h1" className="rd1 film" style={{ height: "820px" }}>
      <div className="pic">
        <Image
          alt="Immeubles de logements en construction au bord d'un quai, grues et palissades de chantier"
          src="/images/immeubles-de-logements.jpg"
          width={1800}
          height={788}
          priority
        />
      </div>
      <div className="foot">
        <div style={{ gridColumn: "1 / span 7" }}>
          <nav aria-label="Fil d'Ariane" className="crumbs" style={{ color: "#FFF" }}>
            <Link style={{ color: "#FFF" }} href={routes.accueil}>
              Accueil
            </Link>
            <span aria-hidden="true">/</span>
            <Link style={{ color: "#FFF" }} href={routes.garanties}>
              Assurances
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "#FFF" }}>
              Dommages-ouvrage
            </span>
          </nav>
          <h1 id="h1" className="t-h1" style={{ marginTop: "20px" }}>
            Assurance dommages-ouvrage
          </h1>
          <p className="t-lead" style={{ marginTop: "20px", color: "#D9D9D9", maxWidth: "520px" }}>
            L'assurance obligatoire du maître d'ouvrage : elle paie la réparation des dommages graves sans attendre de
            désigner un responsable.
          </p>
        </div>
        <div style={{ gridColumn: "8 / span 5" }}>
          <dl className="ruled on-dark" style={{ fontSize: "15px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "96px 1fr",
                gap: "16px",
                padding: "12px 0",
                borderColor: "rgba(255,255,255,.22)",
              }}
            >
              <dt style={{ color: "#B3B3B3" }}>Pour qui</dt>
              <dd>Le maître d'ouvrage : promoteur, marchand de biens, investisseur</dd>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "96px 1fr",
                gap: "16px",
                padding: "12px 0",
                borderColor: "rgba(255,255,255,.22)",
              }}
            >
              <dt style={{ color: "#B3B3B3" }}>Quand</dt>
              <dd>Avant l'ouverture du chantier, c'est une obligation légale</dd>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "96px 1fr",
                gap: "16px",
                padding: "12px 0",
                borderColor: "rgba(255,255,255,.22)",
              }}
            >
              <dt style={{ color: "#B3B3B3" }}>Durée</dt>
              <dd>10 ans à partir de la réception des travaux</dd>
            </div>
          </dl>
          <div
            className="acts"
            style={{ display: "flex", gap: "16px", alignItems: "center", marginTop: "24px", flexWrap: "wrap" }}
          >
            <Link className="btn btn-light" href={routes.devis}>
              Demander une étude DO <Icon name="arrow" />
            </Link>
            <a className="call-a" href="tel:+33100000000">
              <span className="disk">
                <Icon name="phone" />
              </span>
              <span className="tx">
                <span className="k">Appeler le cabinet</span>
                <span className="v">{brand.phone.display}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
