import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function GarantiesCta() {
  return (
    <section aria-labelledby="h-act" className="sec-s on-dark gc" style={{ color: "#FFF" }}>
      <div className="shell cols" style={{ alignItems: "center" }}>
        <div style={{ gridColumn: "1 / span 7" }}>
          <h2 id="h-act" className="t-h2">
            Faites étudier les garanties de votre opération
          </h2>
          <p className="t-lead" style={{ marginTop: "20px", maxWidth: "560px", color: "#D9D9D9" }}>
            Une même demande peut porter sur plusieurs assurances et sur la caution GFA. [Délai de rappel à confirmer]
          </p>
        </div>
        <div
          className="acts"
          style={{
            gridColumn: "8 / span 5",
            display: "flex",
            gap: "16px",
            alignItems: "center",
            justifyContent: "flex-end",
            flexWrap: "wrap",
          }}
        >
          <Link className="btn btn-light" href={routes.devis}>
            Demander une étude <Icon name="arrow" />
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
    </section>
  );
}
