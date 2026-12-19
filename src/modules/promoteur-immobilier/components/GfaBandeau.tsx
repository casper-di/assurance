import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GfaBandeau() {
  return (
    <section aria-labelledby="h-gfa" className="sec prb">
      <div className="shell">
        <div className="band">
          <p className="big" id="h-gfa" role="heading" aria-level={2}>
            La GFA est une caution, pas une assurance.
          </p>
          <div className="side">
            <p>
              Elle garantit aux acquéreurs en VEFA l'achèvement du programme. Elle se demande avant les premières
              ventes.
            </p>
            <Link className="explore" href={routes.cautionGfa}>
              <span className="lbl">Lire la fiche GFA</span>
              <span className="arr">
                <Icon name="arrow-sm" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
