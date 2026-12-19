import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function GfaCaution() {
  return (
    <section aria-labelledby="h-cau" className="sec s-duo" style={{ backgroundColor: "#ffffff" }}>
      <div className="shell">
        <h2 id="h-cau" className="t-h2" style={{ color: "var(--ocean)" }}>
          Une caution, <span className="ac g">pas une assurance.</span>
        </h2>
        <p className="stmt" style={{ marginTop: "32px" }}>
          La GFA garantit aux acquéreurs que <b>l'immeuble sera achevé</b>. Une fois l'immeuble réceptionné,{" "}
          <b className="au">les assurances construction</b> couvrent les dommages à l'ouvrage.
        </p>
        <div style={{ marginTop: "72px" }}>
          <div className="ed">
            <div className="ph-w" style={{ gridColumn: "1 / span 7", order: "1" }}>
              <Image
                alt="Immeuble de logements en construction avec sa grue, vu depuis la rue"
                src="/images/immeuble-de-logements.jpg"
                width={960}
                height={720}
              />
            </div>
            <div className="card l" style={{ gridColumn: "8 / span 5", order: "2" }}>
              <h3>
                <span>Pendant le chantier</span>La GFA
              </h3>
              <dl>
                <div>
                  <dt>Délivrée par</dt>
                  <dd>Une banque ou un assureur caution</dd>
                </div>
                <div>
                  <dt>Elle garantit</dt>
                  <dd>L'achèvement de l'immeuble si le promoteur ne peut pas le finir</dd>
                </div>
                <div>
                  <dt>Pour qui</dt>
                  <dd>Les acquéreurs en VEFA</dd>
                </div>
                <div>
                  <dt>Elle prend fin</dt>
                  <dd>À l'achèvement constaté</dd>
                </div>
              </dl>
              <div className="lnk">
                <Link className="explore" href={routes.devis}>
                  <span className="lbl">Demander ma GFA</span>
                  <span className="arr">
                    <Icon name="arrow-sm" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className="after">
            <div className="relay">
              <span>
                <i aria-hidden="true" />
                Réception de l'ouvrage : les assurances prennent le relais
              </span>
            </div>
            <div className="ed">
              <div className="ph-w" style={{ gridColumn: "6 / span 7", order: "2" }}>
                <Image
                  alt="Résidence de logements en briques livrée, pelouse au pied de l'immeuble"
                  src="/images/residence-de-logements-en-briques.jpg"
                  width={960}
                  height={640}
                />
              </div>
              <div className="card r" style={{ gridColumn: "1 / span 5", order: "1" }}>
                <h3>
                  <span>Après la réception</span>Les assurances construction
                </h3>
                <dl>
                  <div>
                    <dt>Délivrées par</dt>
                    <dd>Un assureur</dd>
                  </div>
                  <div>
                    <dt>Elles couvrent</dt>
                    <dd>Les dommages à l'ouvrage</dd>
                  </div>
                  <div>
                    <dt>Pour qui</dt>
                    <dd>Le maître d'ouvrage et les propriétaires successifs</dd>
                  </div>
                  <div>
                    <dt>Durée</dt>
                    <dd>Jusqu'à 10 ans après la réception</dd>
                  </div>
                </dl>
                <div className="lnk">
                  <Link className="explore" href={routes.dommagesOuvrage}>
                    <span className="lbl">Voir l'assurance dommages-ouvrage</span>
                    <span className="arr">
                      <Icon name="arrow-sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div
              className="band"
              style={{
                borderColor: "#ffffff",
                boxShadow: "0px 30px 60px -40px #F6F3EC59",
                background: "linear-gradient(100deg, #FFFFFF 0%, #D5F6F33B 50%, #FFFFFF 100%)",
              }}
            >
              <p>
                Une caution pour le chantier,{" "}
                <span className="ac">puis les assurances pour les dix ans qui suivent la réception.</span>
              </p>
              <Link className="btn btn-primary" href={routes.devis}>
                Demander ma GFA <Icon name="arrow" />
              </Link>
            </div>
            <p className="t-cap" style={{ marginTop: "28px", color: "var(--st-ink)" }}>
              Présentation simplifiée. Le cabinet précise les garanties de votre opération.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
