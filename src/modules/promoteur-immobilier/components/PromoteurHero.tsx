import Image from "next/image";
import Link from "next/link";
import { Choice, ChoiceGroup } from "@/common/ui/form/ChoiceGroup";
import { Icon } from "@/common/ui/Icon";
import { LeadForm } from "@/common/blocks/LeadForm";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function PromoteurHero() {
  return (
    <section aria-labelledby="h1" className="pr1 on-dark">
      <Image
        alt="Chantier de logements la nuit, grues éclairées au-dessus des immeubles en construction"
        src="/images/chantier-de-logements-la-nuit.jpg"
        width={1280}
        height={852}
        priority
      />{" "}
      <div className="shell">
        <div style={{ gridColumn: "1 / span 7" }}>
          <nav aria-label="Fil d'Ariane" className="crumbs">
            <Link href={routes.accueil}>Accueil</Link>
            <span aria-hidden="true">/</span>
            <Link href={routes.metiers}>Votre métier</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Promoteur immobilier</span>
          </nav>
          <h1 id="h1">Assurance promoteur immobilier</h1>
          <p className="lead">
            De l'achat du terrain à dix ans après la livraison, chaque étape a ses garanties. Le cabinet les étudie
            ensemble, avec un seul interlocuteur.
          </p>
          <div className="facts">
            <div>
              <b>6 étapes</b>
              <span>du terrain aux 10 ans</span>
            </div>
            <div>
              <b>6 garanties</b>
              <span>GFA, DO, CNR, TRC, RCMO, RC Pro</span>
            </div>
            <div>
              <b>1 interlocuteur</b>
              <span>pour toute l'opération</span>
            </div>
          </div>
          <div className="acts">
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
        <LeadForm kind="etude" className="card" style={{ gridColumn: "9 / span 4" }}>
          <h2>Où en est votre opération ?</h2>
          <p className="sub">Le cabinet part de cette étape pour étudier vos garanties.</p>
          <fieldset style={{ border: "0", padding: "0", margin: "0" }}>
            <legend className="sr-only">Étape de l'opération</legend>
            <ChoiceGroup
              name="etape-de-l-operation"
              defaultValue="Lancement des ventes"
              className="grid"
              aria-labelledby="lg-etape-de-l-operation"
            >
              <Choice value="Terrain" className="opt">
                <span className="dot" aria-hidden="true" />
                Terrain
              </Choice>
              <Choice value="Permis" className="opt">
                <span className="dot" aria-hidden="true" />
                Permis
              </Choice>
              <Choice value="Lancement des ventes" className="opt">
                <span className="dot" aria-hidden="true" />
                Lancement des ventes
              </Choice>
              <Choice value="Chantier" className="opt">
                <span className="dot" aria-hidden="true" />
                Chantier
              </Choice>
              <Choice value="Livraison" className="opt">
                <span className="dot" aria-hidden="true" />
                Livraison
              </Choice>
              <Choice value="Après la livraison" className="opt">
                <span className="dot" aria-hidden="true" />
                Après la livraison
              </Choice>
            </ChoiceGroup>
          </fieldset>{" "}
          <Link className="btn btn-sun" href={routes.devis}>
            Faire étudier mon opération <Icon name="arrow" />
          </Link>
        </LeadForm>
      </div>
    </section>
  );
}
