import Image from "next/image";
import Link from "next/link";
import { Choice, ChoiceGroup } from "@/common/ui/form/ChoiceGroup";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function GarantiesHero() {
  return (
    <section aria-labelledby="h1" className="gh">
      <div className="bg">
        <Image
          alt="Grues au-dessus d'un grand chantier de logements à Paris"
          src="/images/grues-au-dessus-d-un-grand.jpg"
          width={1280}
          height={854}
          priority
        />
      </div>
      <div className="shell">
        <nav aria-label="Fil d'Ariane" className="crumbs" style={{ color: "#FFF" }}>
          <Link style={{ color: "#FFF" }} href={routes.accueil}>
            Accueil
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" style={{ color: "#FFF" }}>
            Assurances
          </span>
        </nav>
        <div className="grid">
          <div style={{ gridColumn: "1 / span 6" }}>
            <h1 id="h1">
              Assurance construction <span className="ac">les garanties de votre opération</span>
            </h1>
            <p className="lead">
              Du terrain à dix ans après la livraison : chaque garantie à son moment. Une même demande peut porter sur
              plusieurs d'entre elles.
            </p>
            <div className="nums">
              <div>
                <b>5</b>
                <span>assurances construction</span>
              </div>
              <div>
                <b>1</b>
                <span>caution, la GFA</span>
              </div>
              <div>
                <b>1</b>
                <span>demande pour toutes</span>
              </div>
            </div>
            <div
              className="acts"
              style={{ display: "flex", gap: "16px", alignItems: "center", marginTop: "32px", flexWrap: "wrap" }}
            >
              <Link className="btn btn-g" href={routes.devis}>
                Demander une étude <Icon name="arrow" />
              </Link>
              <a className="call-a" href="tel:+33100000000">
                <span className="disk">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                </span>
                <span className="tx">
                  <span className="k">Appeler le cabinet</span>
                  <span className="v">{brand.phone.display}</span>
                </span>
              </a>
            </div>
          </div>
          <div id="diag" className="diag" style={{ gridColumn: "8 / span 5" }}>
            <h2 id="h-diag">Je ne sais pas quoi choisir</h2>
            <p className="t-body" style={{ marginTop: "8px", color: "#4D5A5F" }}>
              Quatre questions, puis une liste de garanties à faire étudier.
            </p>
            <div style={{ marginTop: "18px" }}>
              <div className="prog" style={{ gridTemplateColumns: "repeat(4,1fr)" }} aria-hidden="true">
                <i className="on" />
                <i />
                <i />
                <i />
              </div>
              <p className="t-label" style={{ marginTop: "16px" }}>
                Question 1 sur 4
              </p>
              <h3 className="t-h3" style={{ marginTop: "8px", fontWeight: "400", fontSize: "24px" }}>
                Vendez-vous des logements sur plan ?
              </h3>
              <ChoiceGroup
                name="choix"
                defaultValue="Oui, en VEFA"
                style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "24px" }}
              >
                <Choice value="Oui, en VEFA" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Oui, en VEFA
                </Choice>
                <Choice value="Non, je construis pour moi ou pour louer" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Non, je construis pour moi ou pour louer
                </Choice>
                <Choice value="Je ne sais pas encore" className="opt">
                  <span className="dot" aria-hidden="true" />
                  Je ne sais pas encore
                </Choice>
              </ChoiceGroup>
              <div className="acts" style={{ display: "flex", justifyContent: "flex-end", marginTop: "24px" }}>
                <a className="btn btn-primary" href="#">
                  Question suivante <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
