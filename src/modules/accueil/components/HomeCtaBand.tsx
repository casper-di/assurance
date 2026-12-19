export function HomeCtaBand() {
  return (
    <section
      className="rb15"
      aria-label="Avis client"
      style={{
        background: "#FFF",
        padding: "120px 0",
        borderTop: "1px solid #E5E4E4",
        borderBottom: "1px solid #E5E4E4",
      }}
    >
      <div className="shell g12">
        <figure className="rb16" style={{ gridColumn: "3 / span 8" }}>
          <blockquote className="rb17 t-quote" style={{ margin: "0" }}>
            « [Avis client réel à intégrer, publié avec l'accord écrit de son auteur. Aucun avis inventé.] »
          </blockquote>{" "}
          <figcaption className="rb18" style={{ marginTop: "28px", fontSize: "14px", lineHeight: "1.5" }}>
            <span style={{ fontWeight: "500" }}>[Prénom N.]</span>
            <span className="sf" style={{ fontStyle: "italic", color: "#666" }}>
              , [fonction, société], avis Google [à vérifier]
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
