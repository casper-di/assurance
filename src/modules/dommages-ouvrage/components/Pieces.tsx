import Image from "next/image";
import { Icon } from "@/common/ui/Icon";

export function Pieces() {
  return (
    <section aria-labelledby="h-pie" className="prep5">
      <Image className="bgp" alt="" src="/images/photo-5.jpg" width={1600} height={2400} />
      <div className="shell">
        <div className="float">
          <h2 id="h-pie" className="t-h2">
            Les pièces à préparer <span className="ac g">pour l'étude</span>
          </h2>
          <p className="t-lead lead">
            Un dossier complet se traite plus vite. Il manque une pièce ? Envoyez la demande quand même.
          </p>
          <div className="lst">
            <div>
              <h3>Le projet</h3>
              <ul>
                <li>
                  <Icon name="document" />
                  <span>Le permis de construire</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>La déclaration d'ouverture de chantier</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>Le coût prévisionnel des travaux</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>Les plans et le descriptif technique</span>
                </li>
              </ul>
            </div>
            <div>
              <h3>Les intervenants</h3>
              <ul>
                <li>
                  <Icon name="document" />
                  <span>L'étude de sol</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>La liste des entreprises et leurs attestations décennales</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>La convention de contrôle technique</span>
                </li>
                <li>
                  <Icon name="document" />
                  <span>[Autres pièces demandées par l'assureur]</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="acts" style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
            <a className="btn btn-primary" href="#">
              Recevoir la liste par e-mail <Icon name="arrow" />
            </a>
          </div>
          <p className="note">Dossier d'étude, dommages-ouvrage : 8 pièces. Liste à confirmer par le cabinet.</p>
        </div>
      </div>
    </section>
  );
}
