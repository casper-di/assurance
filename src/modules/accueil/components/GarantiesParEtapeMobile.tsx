"use client";

import Link from "next/link";
import { routes } from "@/common/config/routes";
import { aSouscrire, enCouverture, phases } from "@/common/content/garanties";
import { Icon } from "@/common/ui/Icon";
import { noSubText, useFicheGarantie } from "../hooks/useFicheGarantie";
import { GarantieChips } from "./GarantieChips";

const row = { display: "grid", gridTemplateColumns: "96px minmax(0,1fr)", gap: "8px", padding: "8px 0" } as const;

/** « 5 assurances, 4 étapes » (mobile) : une étape à la fois, puis la fiche. */
export function GarantiesParEtapeMobile() {
  const { step, go, selected: cur, select, isSelected, fiche } = useFicheGarantie();
  const subs = aSouscrire(step);
  const nx = (step + 1) % phases.length;
  return (
    <section
      className="only-m"
      id="m-garanties"
      aria-labelledby="mh-gar"
      style={{ background: "#1C1C1C", color: "#FFFFFF", padding: "56px 0 48px 16px", overflow: "hidden" }}
    >
      <h2 id="mh-gar" className="t-h2" style={{ paddingRight: "16px" }}>
        5 assurances, 4 étapes.
      </h2>
      <p className="t-body" style={{ marginTop: "12px", paddingRight: "16px", color: "#B3B3B3" }}>
        Passez d&apos;une étape à l&apos;autre. Touchez une assurance pour lire sa fiche. La GFA, qui est une caution,
        est présentée juste après.
      </p>
      <div
        role="group"
        aria-label="Choisir une étape"
        style={{
          marginTop: "22px",
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingRight: "16px",
          scrollbarWidth: "none",
        }}
      >
        {phases.map((p, j) => (
          <button
            key={p}
            type="button"
            className={j === step ? "stab is-sel" : "stab"}
            aria-pressed={j === step}
            onClick={() => go(j)}
          >
            Étape {j + 1}
          </button>
        ))}
      </div>
      <div
        style={{
          marginTop: "16px",
          display: "flex",
          gap: "12px",
          alignItems: "stretch",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            flex: "0 0 322px",
            border: "1px solid rgba(255,255,255,.18)",
            borderRadius: "8px",
            padding: "20px",
            background: "#242424",
          }}
        >
          <p style={{ font: "500 12px/1 Montserrat,Arial,sans-serif", color: "#B3B3B3" }}>
            Étape {step + 1} sur {phases.length}
          </p>
          <h3 style={{ marginTop: "8px", font: "400 24px/1.15 Montserrat,Arial,sans-serif", letterSpacing: "-0.02em" }}>
            {phases[step]}
          </h3>
          <p style={{ marginTop: "18px", fontSize: "13px", color: "#E6D3A3" }}>À souscrire</p>
          <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {subs.length ? (
              <GarantieChips items={subs} kind="s" isSelected={isSelected} onPick={select} />
            ) : (
              <span style={{ fontSize: "14px", color: "#8C8C8C" }}>{noSubText(step)}</span>
            )}
          </div>
          <p style={{ marginTop: "18px", fontSize: "13px", color: "#B3B3B3" }}>Vous êtes couvert par</p>
          <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
            <GarantieChips items={enCouverture(step)} kind="c" isSelected={isSelected} onPick={select} />
          </div>
        </div>
        <div
          aria-hidden="true"
          style={{
            flex: "0 0 200px",
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: "8px",
            padding: "20px",
            opacity: ".5",
          }}
        >
          <p style={{ font: "500 12px/1 Montserrat,Arial,sans-serif", color: "#B3B3B3" }}>Étape {nx + 1}</p>
          <p style={{ marginTop: "8px", font: "400 22px/1.15 Montserrat,Arial,sans-serif" }}>{phases[nx]}</p>
        </div>
      </div>
      <div style={{ marginTop: "14px", paddingRight: "16px", display: "flex", justifyContent: "flex-end", gap: "8px" }}>
        <button type="button" className="mnav" aria-label="Étape précédente" onClick={() => go(step - 1)}>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M10 3L5 8l5 5" />
          </svg>
        </button>
        <button type="button" className="mnav" aria-label="Étape suivante" onClick={() => go(step + 1)}>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M6 3l5 5-5 5" />
          </svg>
        </button>
      </div>
      <div style={{ marginTop: "20px", paddingRight: "16px", boxSizing: "border-box", width: "100%" }}>
        <article
          className="light-card"
          aria-live="polite"
          style={{
            boxSizing: "border-box",
            width: "100%",
            minWidth: "0",
            overflow: "hidden",
            overflowWrap: "anywhere",
            background: "#FFF",
            color: "#000",
            borderRadius: "8px",
            padding: "20px",
          }}
        >
          <p className="t-cap">Fiche</p>
          <p style={{ marginTop: "6px", font: "300 44px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.04em" }}>
            {cur.code}
          </p>
          <h3 style={{ marginTop: "8px", font: "500 18px/1.25 Montserrat,Arial,sans-serif" }}>{cur.name}</h3>
          <p style={{ marginTop: "10px", fontSize: "14.5px", lineHeight: "1.5", color: "#333" }}>{cur.what}</p>
          <dl style={{ marginTop: "12px", fontSize: "13.5px", lineHeight: "1.4", borderTop: "1px solid #E5E4E4" }}>
            <div style={{ ...row, borderBottom: "1px solid #E5E4E4" }}>
              <dt className="muted">À souscrire</dt>
              <dd style={{ fontWeight: "500" }}>{fiche.sub}</dd>
            </div>
            <div style={{ ...row, borderBottom: "1px solid #E5E4E4" }}>
              <dt className="muted">Couvre</dt>
              <dd style={{ fontWeight: "500" }}>{fiche.cover}</dd>
            </div>
            <div style={row}>
              <dt className="muted">Pour qui</dt>
              <dd>{cur.who}</dd>
            </div>
          </dl>
          <Link
            className="btn btn-primary"
            style={{ boxSizing: "border-box", width: "100%", maxWidth: "100%", marginTop: "12px", height: "48px" }}
            href={routes.devis}
          >
            Demander une étude <Icon name="arrow" />
          </Link>
        </article>
      </div>
      <p className="t-cap" style={{ marginTop: "20px", paddingRight: "16px", color: "#B3B3B3" }}>
        Lecture indicative, à valider. Aucune garantie n&apos;est automatique : chacune dépend de l&apos;étude du
        dossier et de l&apos;acceptation par l&apos;assureur ou le garant.
      </p>
    </section>
  );
}
