export function Reperes() {
  return (
    <section className="ra2" aria-label="Repères" style={{ borderBottom: "1px solid #BFBFBF" }}>
      <div className="shell">
        <ul className="ra3" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>
          <li className="ra4" style={{ padding: "24px 24px 24px 0" }}>
            <p
              className="ra5"
              style={{ font: "300 40px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.03em", color: "#000" }}
            >
              [XX]<span style={{ fontSize: ".5em", letterSpacing: "0" }}> ans</span>
            </p>
            <p className="t-cap" style={{ marginTop: "10px", color: "#666" }}>
              d'expérience en assurance construction [à valider]
            </p>
          </li>
          <li
            className="ra6"
            style={{ padding: "24px 24px 24px 0", paddingLeft: "24px", borderLeft: "1px solid #E5E4E4" }}
          >
            <p
              className="ra7"
              style={{ font: "300 40px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.03em", color: "#000" }}
            >
              [XXX]<span style={{ fontSize: ".5em", letterSpacing: "0" }}>+</span>
            </p>
            <p className="t-cap" style={{ marginTop: "10px", color: "#666" }}>
              opérations accompagnées [à valider]
            </p>
          </li>
          <li
            className="ra8"
            style={{ padding: "24px 24px 24px 0", paddingLeft: "24px", borderLeft: "1px solid #E5E4E4" }}
          >
            <p
              className="ra9"
              style={{ font: "300 40px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.03em", color: "#000" }}
            >
              [4,9]<span style={{ fontSize: ".5em", letterSpacing: "0" }}>/5</span>
            </p>
            <p className="t-cap" style={{ marginTop: "10px", color: "#666" }}>
              <span style={{ display: "inline-flex", gap: "2px", verticalAlign: "-2px", color: "#000" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.5l2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.1l-6 3.4 1.4-6.6-4.9-4.5 6.6-.7z" />
                </svg>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.5l2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.1l-6 3.4 1.4-6.6-4.9-4.5 6.6-.7z" />
                </svg>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.5l2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.1l-6 3.4 1.4-6.6-4.9-4.5 6.6-.7z" />
                </svg>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.5l2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.1l-6 3.4 1.4-6.6-4.9-4.5 6.6-.7z" />
                </svg>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.5l2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.1l-6 3.4 1.4-6.6-4.9-4.5 6.6-.7z" />
                </svg>
              </span>{" "}
              [XX] avis Google [à vérifier]
            </p>
          </li>
          <li
            className="ra10"
            style={{ padding: "24px 24px 24px 0", paddingLeft: "24px", borderLeft: "1px solid #E5E4E4" }}
          >
            <p
              className="ra11"
              style={{ font: "300 40px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.03em", color: "#000" }}
            >
              ORIAS
              <span style={{ fontSize: ".5em", letterSpacing: "0" }} />
            </p>
            <p className="t-cap" style={{ marginTop: "10px", color: "#666" }}>
              n° [à compléter], [statut à valider]
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
