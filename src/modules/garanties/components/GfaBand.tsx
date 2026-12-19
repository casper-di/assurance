import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GfaBand() {
  return (
    <section aria-labelledby="h-gfa" className="sec-s gb" style={{ paddingTop: "0" }}>
      <div className="shell">
        <div className="band2">
          <div>
            <h2 id="h-gfa">Et une caution, à part : la GFA</h2>
            <p>
              Si vous vendez sur plan, le notaire vous la demandera. Elle couvre un seul chantier, pour quelques mois.
            </p>
          </div>
          <div className="acts">
            <Link className="btn btn-primary" href={routes.devis}>
              Demander ma GFA <Icon name="arrow" />
            </Link>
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
