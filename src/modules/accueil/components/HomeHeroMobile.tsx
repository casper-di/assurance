import Image from "next/image";
import Link from "next/link";
import { HeaderOnPhoto } from "@/common/layout/HeaderOnPhoto";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

export function HomeHeroMobile() {
  return (
    <section
      className="only-m"
      aria-labelledby="mh1"
      style={{ position: "relative", overflow: "hidden", color: "#FFFFFF", background: "#1C1C1C" }}
    >
      {" "}
      <Image
        alt="Vue aérienne d'un îlot de logements en construction entre des immeubles anciens, sous deux grues à tour"
        style={{
          position: "absolute",
          left: "0",
          right: "0",
          top: "0",
          width: "100%",
          height: "720px",
          objectFit: "cover",
          objectPosition: "55% 0%",
        }}
        src="/images/vue-aerienne-d-un-ilot.jpg"
        width={1920}
        height={1080}
      />{" "}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "0",
          right: "0",
          top: "0",
          height: "720px",
          background:
            "linear-gradient(180deg,rgba(0,0,0,.45) 0px,rgba(0,0,0,.25) 140px,rgba(8,12,14,.62) 260px,rgba(8,12,14,.86) 420px,rgba(8,12,14,.94) 620px,#1C1C1C 720px)",
        }}
      />
      <HeaderOnPhoto variant="mobile" />
      <p style={{ position: "absolute", right: "16px", top: "72px", fontSize: "10px", color: "rgba(255,255,255,.6)" }}>
        Image d'illustration
      </p>
      <div style={{ position: "relative", padding: "224px 16px 40px" }}>
        <p
          id="mh1"
          className="t-h1"
          style={{
            textShadow: "0 1px 2px rgba(0,0,0,.35),0 2px 18px rgba(0,0,0,.35)",
            fontSize: "34px",
            lineHeight: "1.08",
          }}
        >
          <span style={{ display: "block", fontWeight: "600", letterSpacing: "-0.035em" }}>
            Assurance construction et garanties financières
          </span>
          <span style={{ display: "block", fontWeight: "300", letterSpacing: "-0.025em" }}>
            pour vos opérations immobilières.
          </span>
        </p>
        <p
          className="t-intro"
          style={{
            textShadow: "0 1px 2px rgba(0,0,0,.35),0 2px 18px rgba(0,0,0,.35)",
            marginTop: "20px",
            fontSize: "15px",
            paddingTop: "16px",
            borderTop: "1px solid rgba(255,255,255,.5)",
            color: "#FFF",
          }}
        >
          Dommages-ouvrage, CNR, assurances chantier, RC Pro et caution GFA, étudiées ensemble.
        </p>
        <div className="on-photo" style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <Link className="btn btn-light" href={routes.devis}>
            Demander un devis <Icon name="arrow" />
          </Link>{" "}
          <a className="call-a mfull" href="tel:+33100000000">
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
        <p style={{ marginTop: "40px", font: "600 13px/1 Montserrat,Arial,sans-serif" }}>Vous êtes</p>
        <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link className="mcard" style={{ gridTemplateColumns: "80px 1fr auto" }} href={routes.promoteur}>
            {" "}
            <Image
              alt=""
              style={{ width: "80px", height: "60px", objectFit: "cover", borderRadius: "4px" }}
              src="/images/photo-2.jpg"
              width={1000}
              height={1074}
            />
            <span>
              <span style={{ display: "block", font: "600 15px/1.25 Montserrat,Arial,sans-serif" }}>
                Promoteur immobilier
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "13px", color: "#E6D3A3" }}>
                GFA, DO, CNR, TRC, RCMO
              </span>
            </span>{" "}
            <span className="ar">
              <Icon name="arrow-sm" />
            </span>
          </Link>
          <Link className="mcard" style={{ gridTemplateColumns: "80px 1fr auto" }} href={routes.metiers}>
            {" "}
            <Image
              alt=""
              style={{ width: "80px", height: "60px", objectFit: "cover", borderRadius: "4px" }}
              src="/images/photo-3.jpg"
              width={1600}
              height={1200}
            />
            <span>
              <span style={{ display: "block", font: "600 15px/1.25 Montserrat,Arial,sans-serif" }}>
                Marchand de biens
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "13px", color: "#E6D3A3" }}>
                DO, CNR, RC Pro
              </span>
            </span>{" "}
            <span className="ar">
              <Icon name="arrow-sm" />
            </span>
          </Link>
          <Link className="mcard" style={{ gridTemplateColumns: "80px 1fr auto" }} href={routes.metiers}>
            {" "}
            <Image
              alt=""
              style={{ width: "80px", height: "60px", objectFit: "cover", borderRadius: "4px" }}
              src="/images/photo-4.jpg"
              width={1600}
              height={906}
            />
            <span>
              <span style={{ display: "block", font: "600 15px/1.25 Montserrat,Arial,sans-serif" }}>
                Maître d'ouvrage, lotisseur
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "13px", color: "#E6D3A3" }}>
                DO, TRC, RCMO
              </span>
            </span>{" "}
            <span className="ar">
              <Icon name="arrow-sm" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
