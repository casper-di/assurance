import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function CabinetHero() {
  return (
    <section aria-labelledby="h1" className="cb1 on-dark">
      <div className="tx">
        <nav aria-label="Fil d'Ariane" className="crumbs">
          <Link href={routes.accueil}>Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Le cabinet</span>
        </nav>
        <h1 id="h1">Courtier en assurance construction</h1>
        <p className="lead">
          Un cabinet de courtage dédié aux assurances construction et aux cautions des professionnels de l'immobilier.
          [Positionnement à valider]
        </p>
        <div className="acts">
          <Link className="btn btn-ja" href={routes.contact}>
            Être rappelé <Icon name="arrow" />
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
        <div className="facts">
          <div>
            <b>Courtage</b>
            <span>pour les professionnels de l'immobilier</span>
          </div>
          <div>
            <b>Construction</b>
            <span>assurances et cautions</span>
          </div>
          <div>
            <b>1 interlocuteur</b>
            <span>de l'étude à la vie du contrat</span>
          </div>
        </div>
      </div>
      <div className="pic">
        <Image
          alt="Grand bureau lumineux aux fenêtres d'atelier, tables de travail"
          src="/images/grand-bureau-lumineux-aux-fenetres.jpg"
          width={1280}
          height={858}
          priority
        />
      </div>
    </section>
  );
}
