import Image from "next/image";
import { Icon } from "@/common/ui/Icon";

export function MetierPair() {
  return (
    <section aria-labelledby="h-mdb" className="sec me2">
      <div className="shell">
        <div className="pair">
          <article>
            <div className="ph">
              <Image
                alt="Maison ancienne en rénovation, charpente neuve et échafaudages"
                src="/images/maison-ancienne-en-renovation.jpg"
                width={1280}
                height={852}
              />
            </div>
            <div className="tx">
              <h2 id="h-mdb">Marchands de biens</h2>
              <p>
                Vous rénovez puis revendez : la dommages-ouvrage selon la nature des travaux, la CNR à la revente.
                [Texte à valider]
              </p>
              <div className="ft">
                <span className="chips">
                  <span className="chip">DO</span>
                  <span className="chip">CNR</span>
                  <span className="chip">RC Pro</span>
                </span>
                <a className="btn btn-cob" href="#">
                  Assurances pour marchands de biens <Icon name="arrow" />
                </a>
              </div>
            </div>
          </article>
          <article>
            <div className="ph">
              <Image
                alt="Maisons neuves en briques sur un terrain en cours d'aménagement"
                src="/images/maisons-neuves-en-briques.jpg"
                width={1280}
                height={892}
              />
            </div>
            <div className="tx">
              <h2 id="h-mo">Maîtres d'ouvrage et lotisseurs</h2>
              <p>
                Vous faites construire pour vous ou aménagez un terrain : les garanties de chantier et de responsabilité
                à prévoir. [Texte à valider]
              </p>
              <div className="ft">
                <span className="chips">
                  <span className="chip">DO</span>
                  <span className="chip">TRC</span>
                  <span className="chip">RCMO</span>
                  <span className="chip">RC Pro</span>
                </span>
                <a className="btn btn-cob" href="#">
                  Assurances pour maîtres d'ouvrage <Icon name="arrow" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
