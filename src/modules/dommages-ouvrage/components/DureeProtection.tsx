import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { routes } from "@/common/config/routes";

export function DureeProtection() {
  return (
    <section aria-labelledby="h-ten" className="sec s-duo">
      <div className="shell">
        <div className="ed">
          <div className="ph-w" style={{ gridColumn: "1 / span 7", order: "1" }}>
            <Image
              alt="Façade d'un immeuble de logements livré"
              src="/images/facade-d-un-immeuble-de-logements.jpg"
              width={1200}
              height={750}
            />
          </div>
          <div className="card l" style={{ gridColumn: "8 / span 5", order: "2" }}>
            <p aria-hidden="true" className="ten">
              10<span>ans</span>
            </p>
            <h2 id="h-ten" className="ten-h">
              De protection <span className="ac g">après la réception des travaux</span>
            </h2>
            <dl>
              <div>
                <dt>À quoi elle sert</dt>
                <dd>
                  Faire réparer vite les dommages graves, sans attendre de savoir quelle entreprise est responsable.
                </dd>
              </div>
              <div>
                <dt>À partir de quand</dt>
                <dd>La réception des travaux. Elle se souscrit avant l'ouverture du chantier.</dd>
              </div>
              <div>
                <dt>Ce qu'elle couvre</dt>
                <dd>La solidité de l'ouvrage, l'usage rendu impossible, les équipements indissociables.</dd>
              </div>
            </dl>
            <div className="lnk">
              <Link className="btn btn-primary" href={routes.devis}>
                Demander une étude DO <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
        <div className="ruler10">
          <div className="rd2" style={{ height: "14px", borderRadius: "7px", background: "#C9A24A" }} />
          <p
            className="rd3"
            style={{ marginTop: "12px", font: "600 14px/1.2 Montserrat,Arial,sans-serif", color: "#002934" }}
          >
            Dommages-ouvrage : couverture continue de la réception à la dixième année
          </p>
          <div
            className="yrs"
            style={{ position: "relative", height: "48px", marginTop: "20px", borderTop: "1.5px solid #002934" }}
          >
            <span
              style={{ position: "absolute", left: "0%", top: "0", height: "18px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "0%",
                top: "26px",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#002934",
                whiteSpace: "nowrap",
              }}
            >
              Réception
            </span>
            <span
              style={{ position: "absolute", left: "10%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "10%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 1
            </span>
            <span
              style={{ position: "absolute", left: "20%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "20%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 2
            </span>
            <span
              style={{ position: "absolute", left: "30%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "30%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 3
            </span>
            <span
              style={{ position: "absolute", left: "40%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "40%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 4
            </span>
            <span
              style={{ position: "absolute", left: "50%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 5
            </span>
            <span
              style={{ position: "absolute", left: "60%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "60%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 6
            </span>
            <span
              style={{ position: "absolute", left: "70%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "70%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 7
            </span>
            <span
              style={{ position: "absolute", left: "80%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "80%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 8
            </span>
            <span
              style={{ position: "absolute", left: "90%", top: "0", height: "10px", borderLeft: "1.5px solid #002934" }}
            />
            <span
              style={{
                position: "absolute",
                left: "90%",
                top: "26px",
                transform: "translateX(-50%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#4A6670",
                whiteSpace: "nowrap",
              }}
            >
              An 9
            </span>
            <span
              style={{
                position: "absolute",
                left: "100%",
                top: "0",
                height: "18px",
                borderLeft: "1.5px solid #002934",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: "100%",
                top: "26px",
                transform: "translateX(-100%)",
                font: "600 13px/1 Montserrat,Arial,sans-serif",
                color: "#002934",
                whiteSpace: "nowrap",
              }}
            >
              An 10
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
