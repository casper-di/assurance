import { Icon } from "@/common/ui/Icon";

export function Methode() {
  return (
    <section
      id="methode"
      aria-labelledby="h-meth"
      className="rb1 shell"
      style={{ paddingTop: "24px", paddingBottom: "120px" }}
    >
      <div className="g12" style={{ alignItems: "end", marginBottom: "56px" }}>
        <div style={{ gridColumn: "1 / span 7" }}>
          <h2 id="h-meth" className="t-h2">
            Trois étapes, un seul interlocuteur.
          </h2>
        </div>
        <p className="rb2 t-lead muted" style={{ gridColumn: "9 / span 4" }}>
          Chaque étape vous rapproche de la proposition. La première commence ici.
        </p>
      </div>
      <ol
        className="steps3 rb3"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 64px 1fr 64px 1fr",
          alignItems: "stretch",
          padding: "0",
          margin: "0",
        }}
      >
        <li
          className="rb4 on-dark"
          style={{
            position: "relative",
            listStyle: "none",
            background: "#000",
            color: "#FFF",
            border: "1px solid #000",
            borderRadius: "8px",
            padding: "32px 28px",
            display: "flex",
            flexDirection: "column",
            minHeight: "320px",
          }}
        >
          {" "}
          <span
            style={{
              position: "absolute",
              top: "-14px",
              left: "24px",
              height: "28px",
              padding: "0 12px",
              borderRadius: "80px",
              background: "#C9A24A",
              color: "#000",
              display: "inline-flex",
              alignItems: "center",
              font: "600 12px/1 Montserrat,Arial,sans-serif",
            }}
          >
            Vous êtes ici
          </span>{" "}
          <p
            className="rb5"
            style={{ font: "300 88px/.85 Montserrat,Arial,sans-serif", letterSpacing: "-0.06em", color: "#B3B3B3" }}
          >
            01
          </p>
          <h3
            className="rb6"
            style={{ marginTop: "20px", font: "400 24px/1.2 Montserrat,Arial,sans-serif", letterSpacing: "-0.02em" }}
          >
            Vous présentez votre opération
          </h3>
          <p className="t-body" style={{ marginTop: "10px", color: "#D9D9D9" }}>
            Par téléphone ou avec le formulaire : nature du projet, calendrier, garanties envisagées.
          </p>
          <div style={{ marginTop: "auto", paddingTop: "22px" }}>
            <a className="btn btn-light btn-s" href="#demande">
              Commencer <Icon name="arrow" />
            </a>
          </div>
        </li>
        <li
          className="step-arr rb7"
          aria-hidden="true"
          style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "center", color: "#000" }}
        >
          <svg width="40" height="18" viewBox="0 0 40 18" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M0 9h37M30 2l7 7-7 7" />
          </svg>
        </li>
        <li
          className="rb8 "
          style={{
            position: "relative",
            listStyle: "none",
            background: "#FFF",
            color: "#000",
            border: "1px solid #000",
            borderRadius: "8px",
            padding: "32px 28px",
            display: "flex",
            flexDirection: "column",
            minHeight: "320px",
          }}
        >
          <p
            className="rb9"
            style={{ font: "300 88px/.85 Montserrat,Arial,sans-serif", letterSpacing: "-0.06em", color: "#666" }}
          >
            02
          </p>
          <h3
            className="rb10"
            style={{ marginTop: "20px", font: "400 24px/1.2 Montserrat,Arial,sans-serif", letterSpacing: "-0.02em" }}
          >
            Le cabinet étudie votre dossier
          </h3>
          <p className="t-body" style={{ marginTop: "10px", color: "#666" }}>
            Analyse des besoins et des pièces, puis consultation des assureurs ou garants partenaires. [Modalités à
            valider]
          </p>
        </li>
        <li
          className="step-arr rb11"
          aria-hidden="true"
          style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "center", color: "#000" }}
        >
          <svg width="40" height="18" viewBox="0 0 40 18" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M0 9h37M30 2l7 7-7 7" />
          </svg>
        </li>
        <li
          className="rb12 "
          style={{
            position: "relative",
            listStyle: "none",
            background: "#FFF",
            color: "#000",
            border: "1px solid #000",
            borderRadius: "8px",
            padding: "32px 28px",
            display: "flex",
            flexDirection: "column",
            minHeight: "320px",
          }}
        >
          <p
            className="rb13"
            style={{ font: "300 88px/.85 Montserrat,Arial,sans-serif", letterSpacing: "-0.06em", color: "#666" }}
          >
            03
          </p>
          <h3
            className="rb14"
            style={{ marginTop: "20px", font: "400 24px/1.2 Montserrat,Arial,sans-serif", letterSpacing: "-0.02em" }}
          >
            Vous recevez une proposition
          </h3>
          <p className="t-body" style={{ marginTop: "10px", color: "#666" }}>
            Les options possibles et leurs conditions vous sont présentées. Vous décidez. [Délai à confirmer]
          </p>
        </li>
      </ol>
    </section>
  );
}
