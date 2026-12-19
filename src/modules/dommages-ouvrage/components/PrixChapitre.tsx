import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function PrixChapitre() {
  return (
    <section aria-labelledby="h-prix" className="sec chap">
      <div className="shell">
        <div className="cols" style={{ alignItems: "end" }}>
          <h2 id="h-prix" className="t-h2" style={{ gridColumn: "1 / span 6", color: "#FFF" }}>
            Ce qui fait le prix <span className="ac">de votre DO</span>
          </h2>
          <p className="t-lead" style={{ gridColumn: "8 / span 5", color: "var(--on-ocean)" }}>
            Cinq éléments, étudiés par le cabinet avant toute proposition.
          </p>
        </div>
        <div className="cols" style={{ marginTop: "64px", alignItems: "stretch" }}>
          <div className="frame" style={{ gridColumn: "1 / span 5" }}>
            <Image
              alt="Chantier de logements au bord d'un quai"
              src="/images/immeubles-de-logements.jpg"
              width={1800}
              height={788}
            />
          </div>
          <ul className="facts" style={{ gridColumn: "7 / span 6", alignSelf: "center" }}>
            <li>
              <span className="d" aria-hidden="true" />
              <div>
                <h3>Coût des travaux</h3>
                <p>Le montant prévisionnel, base du calcul.</p>
              </div>
            </li>
            <li>
              <span className="d" aria-hidden="true" />
              <div>
                <h3>Nature de l'ouvrage</h3>
                <p>Neuf ou rénovation, logements, bureaux, commerces.</p>
              </div>
            </li>
            <li>
              <span className="d" aria-hidden="true" />
              <div>
                <h3>Sol et techniques</h3>
                <p>L'étude de sol et les procédés de construction.</p>
              </div>
            </li>
            <li>
              <span className="d" aria-hidden="true" />
              <div>
                <h3>Entreprises assurées</h3>
                <p>Les attestations décennales de chaque lot.</p>
              </div>
            </li>
            <li>
              <span className="d" aria-hidden="true" />
              <div>
                <h3>Contrôle technique</h3>
                <p>La présence d'un contrôleur désigné. [Rôle à valider]</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="goal">
          <p>
            <i aria-hidden="true" />
            Aucun tarif affiché : la prime se calcule après étude du dossier.
          </p>
          <Link className="btn" href={routes.devis}>
            Faire chiffrer mon opération <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
