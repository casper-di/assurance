import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function PromoteursSpotlight() {
  return (
    <section aria-labelledby="h-p" className="sec mep">
      <div className="shell">
        <div className="stage">
          <Image
            alt="Chantier de logements collectifs, plusieurs grues au-dessus des immeubles en construction"
            src="/images/chantier-de-logements-collectifs.jpg"
            width={1280}
            height={854}
          />{" "}
          <div className="card">
            <h2 id="h-p" className="big">
              Promoteurs immobiliers
            </h2>
            <p className="lead">
              Vous vendez sur plan : la GFA avant les ventes, puis la DO et la CNR avant le chantier.
            </p>
            <div className="spec">
              <div>
                <span>Avant les ventes</span>
                <span className="chips">
                  <span className="chip">GFA</span>
                </span>
              </div>
              <div>
                <span>Avant le chantier</span>
                <span className="chips">
                  <span className="chip">DO</span>
                  <span className="chip">CNR</span>
                </span>
              </div>
              <div>
                <span>Pendant les travaux</span>
                <span className="chips">
                  <span className="chip">TRC</span>
                  <span className="chip">RCMO</span>
                </span>
              </div>
            </div>{" "}
            <Link className="btn btn-cob" style={{ marginTop: "28px" }} href={routes.promoteur}>
              Assurances pour promoteurs <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
