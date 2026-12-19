import Image from "next/image";
import Link from "next/link";
import { HeaderOnPhoto } from "@/common/layout/HeaderOnPhoto";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function HomeHero() {
  return (
    <section
      className="hero-d ra1 hide-m"
      aria-labelledby="h1"
      style={{ position: "relative", height: "720px", overflow: "hidden", color: "#FFFFFF", background: "#2a2e30" }}
    >
      {" "}
      <Image
        alt="Vue aérienne d'un îlot de logements en construction entre des immeubles anciens, sous deux grues à tour"
        style={{
          position: "absolute",
          inset: "0",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "60% 50%",
        }}
        src="/images/vue-aerienne-d-un-ilot.jpg"
        width={1920}
        height={1080}
        priority
      />{" "}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "0",
          background:
            "linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,.1) 22%,rgba(0,0,0,.2) 50%,rgba(0,0,0,.75) 100%),linear-gradient(90deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 60%)",
        }}
      />
      <HeaderOnPhoto variant="desktop" />
      <div
        className="hero-in shell g12"
        style={{ position: "absolute", left: "0", right: "0", bottom: "56px", alignItems: "end" }}
      >
        <div style={{ gridColumn: "1 / span 8" }}>
          <h1
            id="h1"
            className="t-h1"
            style={{
              textShadow: "0 1px 2px rgba(0,0,0,.35),0 2px 18px rgba(0,0,0,.35)",
              fontSize: "56px",
              lineHeight: "1.06",
            }}
          >
            <span style={{ display: "block", fontWeight: "600", letterSpacing: "-0.04em" }}>
              Assurance construction et garanties financières
            </span>
            <span style={{ display: "block", fontWeight: "300", letterSpacing: "-0.03em" }}>
              pour vos opérations immobilières.
            </span>
          </h1>
          <p
            className="t-intro"
            style={{
              textShadow: "0 1px 2px rgba(0,0,0,.35),0 2px 18px rgba(0,0,0,.35)",
              marginTop: "28px",
              maxWidth: "460px",
              paddingTop: "16px",
              borderTop: "1px solid rgba(255,255,255,.5)",
              color: "rgba(255,255,255,.9)",
            }}
          >
            Dommages-ouvrage, CNR, assurances chantier, RC Pro et caution GFA, étudiées ensemble pour une même
            opération.
          </p>
          <div style={{ display: "flex", gap: "16px", marginTop: "40px", flexWrap: "wrap", alignItems: "center" }}>
            {" "}
            <Link className="btn btn-light" href={routes.devis}>
              Demander un devis <Icon name="arrow" />
            </Link>{" "}
            <a className="call-a" href="tel:+33100000000">
              <span className="disk">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M5 3.5h4l1.8 4.6-2.4 1.5a11 11 0 0 0 6 6l1.5-2.4 4.6 1.8v4a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
                </svg>
              </span>
              <span className="tx">
                <span className="k">Appeler le cabinet</span>
                <span className="v">{brand.phone.display}</span>
              </span>
            </a>{" "}
          </div>
        </div>
        <div style={{ gridColumn: "9 / span 4" }}>
          <p style={{ font: "600 13px/1 Montserrat,Arial,sans-serif", color: "#FFF", marginBottom: "16px" }}>
            Vous êtes
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <a className="mcard" href="#metiers" style={{ gridTemplateColumns: "96px 1fr auto" }}>
              {" "}
              <Image
                alt=""
                style={{ width: "96px", height: "72px", objectFit: "cover", borderRadius: "4px" }}
                src="/images/photo-2.jpg"
                width={1000}
                height={1074}
              />
              <span>
                <span style={{ display: "block", font: "600 16px/1.25 Montserrat,Arial,sans-serif" }}>
                  Promoteur immobilier
                </span>
                <span style={{ display: "block", marginTop: "6px", fontSize: "13px", color: "#E6D3A3" }}>
                  GFA, DO, CNR, TRC, RCMO
                </span>
              </span>{" "}
              <span className="ar">
                <Icon name="arrow-sm" />
              </span>
            </a>
            <a className="mcard" href="#metiers" style={{ gridTemplateColumns: "96px 1fr auto" }}>
              {" "}
              <Image
                alt=""
                style={{ width: "96px", height: "72px", objectFit: "cover", borderRadius: "4px" }}
                src="/images/photo-3.jpg"
                width={1600}
                height={1200}
              />
              <span>
                <span style={{ display: "block", font: "600 16px/1.25 Montserrat,Arial,sans-serif" }}>
                  Marchand de biens
                </span>
                <span style={{ display: "block", marginTop: "6px", fontSize: "13px", color: "#E6D3A3" }}>
                  DO, CNR, RC Pro
                </span>
              </span>{" "}
              <span className="ar">
                <Icon name="arrow-sm" />
              </span>
            </a>
            <a className="mcard" href="#metiers" style={{ gridTemplateColumns: "96px 1fr auto" }}>
              {" "}
              <Image
                alt=""
                style={{ width: "96px", height: "72px", objectFit: "cover", borderRadius: "4px" }}
                src="/images/photo-4.jpg"
                width={1600}
                height={906}
              />
              <span>
                <span style={{ display: "block", font: "600 16px/1.25 Montserrat,Arial,sans-serif" }}>
                  Maître d'ouvrage, lotisseur
                </span>
                <span style={{ display: "block", marginTop: "6px", fontSize: "13px", color: "#E6D3A3" }}>
                  DO, TRC, RCMO
                </span>
              </span>{" "}
              <span className="ar">
                <Icon name="arrow-sm" />
              </span>
            </a>
          </div>
        </div>
      </div>
      <p
        style={{
          position: "absolute",
          right: "24px",
          top: "92px",
          fontSize: "11px",
          textShadow: "0 1px 2px rgba(0,0,0,.4)",
          color: "rgba(255,255,255,.6)",
        }}
      >
        Image d'illustration
      </p>
    </section>
  );
}
