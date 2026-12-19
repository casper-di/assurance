import Link from "next/link";
import { Icon } from "@/common/ui/Icon";
import { brand } from "@/common/content/brand";
import { routes } from "@/common/config/routes";

/** En-tête posé sur la photo du haut de l'accueil (version bureau ou mobile). */
export function HeaderOnPhoto({ variant }: { variant: "desktop" | "mobile" }) {
  if (variant === "mobile") {
    return (
      <header
        className="on-photo"
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          right: "0",
          zIndex: "5",
          height: "64px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "0 12px 0 16px",
          color: "#FFF",
          background: "rgba(12,14,15,.42)",
          WebkitBackdropFilter: "blur(18px)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(255,255,255,.14)",
        }}
      >
        {" "}
        <a
          href="#"
          style={{
            font: "600 17px/1 Montserrat,Arial,sans-serif",
            letterSpacing: ".02em",
            textDecoration: "none",
            color: "#FFF",
            flex: "1 1 auto",
          }}
        >
          {brand.name}
        </a>{" "}
        <a className="call-a sm" href="tel:+33100000000" aria-label="Appeler le [01 00 00 00 00]">
          <span className="disk">
            <Icon name="phone" />
          </span>
          <span className="v">Appeler</span>
        </a>{" "}
        <details className="navm navm-on">
          <summary>Menu</summary>
          <nav aria-label="Menu" className="navm-p">
            {" "}
            <Link href={routes.garanties}>Assurances</Link>
            <Link href={routes.cautionGfa}>Caution GFA</Link>
            <Link href={routes.metiers}>Votre métier</Link>
            <Link href={routes.cabinet}>Méthode</Link>
            <Link href={routes.cabinet}>Le cabinet</Link>
            <Link href={routes.faq}>FAQ</Link>{" "}
            <Link className="navm-cta" href={routes.devis}>
              Demander un devis
            </Link>
          </nav>
        </details>
      </header>
    );
  }
  return (
    <header
      className="on-photo"
      style={{
        position: "relative",
        zIndex: "2",
        height: "80px",
        display: "flex",
        alignItems: "center",
        gap: "40px",
        padding: "0 24px",
        color: "#FFFFFF",
        background: "rgba(12,14,15,.42)",
        WebkitBackdropFilter: "blur(18px) saturate(1.1)",
        backdropFilter: "blur(18px) saturate(1.1)",
        borderBottom: "1px solid rgba(255,255,255,.14)",
      }}
    >
      {" "}
      <a
        href="#"
        style={{
          font: "600 20px/1 Montserrat,Arial,sans-serif",
          letterSpacing: ".02em",
          textDecoration: "none",
          flex: "0 0 auto",
        }}
      >
        {brand.name}
      </a>{" "}
      <nav
        aria-label="Navigation principale"
        style={{ flex: "1 1 auto", display: "flex", justifyContent: "center", gap: "32px" }}
      >
        {" "}
        <Link className="navlink" href={routes.garanties}>
          Assurances
        </Link>
        <Link className="navlink" href={routes.cautionGfa}>
          Caution GFA
        </Link>
        <Link className="navlink" href={routes.metiers}>
          Votre métier
        </Link>
        <Link className="navlink" href={routes.cabinet}>
          Méthode
        </Link>
        <Link className="navlink" href={routes.cabinet}>
          Le cabinet
        </Link>
        <Link className="navlink" href={routes.faq}>
          FAQ
        </Link>{" "}
      </nav>{" "}
      <a className="call-a sm" href="tel:+33100000000" aria-label="Appeler le cabinet : [01 00 00 00 00]">
        <span className="disk">
          <Icon name="phone" />
        </span>
        <span className="v">{brand.phone.display}</span>
      </a>{" "}
      <Link className="btn btn-light btn-s" href={routes.devis}>
        Demander un devis
      </Link>{" "}
      <details className="navm">
        <summary>Menu</summary>
        <nav aria-label="Menu" className="navm-p">
          {" "}
          <Link href={routes.garanties}>Assurances</Link>
          <Link href={routes.cautionGfa}>Caution GFA</Link>
          <Link href={routes.metiers}>Votre métier</Link>
          <Link href={routes.cabinet}>Méthode</Link>
          <Link href={routes.cabinet}>Le cabinet</Link>
          <Link href={routes.faq}>FAQ</Link>{" "}
          <Link className="navm-cta" href={routes.devis}>
            Demander un devis
          </Link>
        </nav>
      </details>
    </header>
  );
}
