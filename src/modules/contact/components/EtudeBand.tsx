import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function EtudeBand() {
  return (
    <section aria-labelledby="h-et" className="sec ct2">
      <div className="shell">
        <div className="band on-dark">
          <div className="tx">
            <h2 id="h-et">Vous avez une opération à faire étudier ?</h2>
            <p>La demande d'étude est plus rapide : elle pose les bonnes questions.</p>
            <div className="acts">
              <Link className="btn btn-mt" href={routes.devis}>
                Demander une étude <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="pic">
            <Image
              alt="Bureau devant une fenêtre, écran d'ordinateur posé sur la table"
              src="/images/bureau-devant-une-fenetre-ecran.jpg"
              width={1280}
              height={854}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
