import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function DoCta() {
  return (
    <section aria-labelledby="h-act" className="sec act5">
      <div className="shell">
        <div className="wrapc">
          <div className="fpan">
            <h2 id="h-act" className="t-h2">
              Faites étudier <span className="ac g">votre dommages-ouvrage</span>
            </h2>
            <p className="t-lead">
              Présentez votre opération en quelques lignes. Le cabinet vous rappelle pour préciser le dossier. [Délai de
              rappel à confirmer]
            </p>
            <div className="btns">
              <Link className="btn btn-primary" href={routes.devis}>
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
          <div className="ph">
            <Image
              alt="Immeubles de logements récents, balcons blancs et arbres en pied d'immeuble"
              src="/images/immeubles-de-logements-recents.jpg"
              width={1280}
              height={862}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
