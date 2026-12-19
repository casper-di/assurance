"use client";

import Link from "next/link";
import { routes } from "@/common/config/routes";
import { aSouscrire, enCouverture, phases } from "@/common/content/garanties";
import { Icon } from "@/common/ui/Icon";
import { noSubText, useFicheGarantie } from "../hooks/useFicheGarantie";
import { GarantieChips } from "./GarantieChips";

const row = { display: "grid", gridTemplateColumns: "100px 1fr", gap: "10px", padding: "8px 0" } as const;

/** « 5 assurances, 4 étapes » (bureau) : la frise des étapes et la fiche de la garantie choisie. */
export function GarantiesParEtape() {
  const { selected: cur, select, isSelected, subscribeStep, fiche } = useFicheGarantie();
  return (
    <section
      id="garanties"
      aria-labelledby="h-gar"
      className="hide-m on-dark"
      style={{ background: "#1C1C1C", color: "#FFFFFF", padding: "104px 0 112px" }}
    >
      <div className="shell">
        <div className="g12" style={{ alignItems: "end" }}>
          <div style={{ gridColumn: "1 / span 8" }}>
            <h2 id="h-gar" className="t-h1">
              5 assurances, 4 étapes.
            </h2>
          </div>{" "}
          <p className="t-lead" style={{ gridColumn: "9 / span 4", color: "#B3B3B3" }}>
            À chaque étape de l&apos;opération : ce qu&apos;il faut souscrire, et ce qui vous couvre déjà. Cliquez sur
            une assurance pour lire sa fiche. La GFA, qui est une caution, est présentée juste en dessous.
          </p>
        </div>
        <ol
          className="phz"
          style={{ marginTop: "64px", display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}
        >
          {phases.map((name, j) => {
            const subs = aSouscrire(j);
            const gold = j === subscribeStep;
            return (
              <li key={name} style={{ paddingRight: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "0 0 auto",
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      border: `1px solid ${gold ? "#C9A24A" : "#FFF"}`,
                      background: gold ? "#C9A24A" : "#1C1C1C",
                    }}
                  />
                  <span style={{ flex: "1", borderTop: "1px solid rgba(255,255,255,.3)" }} />
                </div>
                <p style={{ marginTop: "18px", font: "500 12.5px/1 Montserrat,Arial,sans-serif", color: "#B3B3B3" }}>
                  Étape {j + 1}
                </p>
                <h3
                  className="phz-h"
                  style={{
                    marginTop: "8px",
                    font: "400 26px/1.15 Montserrat,Arial,sans-serif",
                    letterSpacing: "-0.02em",
                    minHeight: "60px",
                  }}
                >
                  {name}
                </h3>
                <p style={{ marginTop: "22px", fontSize: "13px", color: "#E6D3A3" }}>À souscrire</p>
                <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "8px", minHeight: "36px" }}>
                  {subs.length ? (
                    <GarantieChips items={subs} kind="s" isSelected={isSelected} onPick={select} />
                  ) : (
                    <span style={{ fontSize: "14px", lineHeight: "36px", color: "#8C8C8C" }}>{noSubText(j)}</span>
                  )}
                </div>
                <p style={{ marginTop: "20px", fontSize: "13px", color: "#B3B3B3" }}>Vous êtes couvert par</p>
                <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <GarantieChips items={enCouverture(j)} kind="c" isSelected={isSelected} onPick={select} />
                </div>
              </li>
            );
          })}
        </ol>
        <div
          className="fiche light-card"
          aria-live="polite"
          style={{
            marginTop: "48px",
            background: "#FFF",
            color: "#000",
            borderRadius: "8px",
            padding: "32px 36px",
            display: "grid",
            gridTemplateColumns: "140px minmax(0,1.3fr) minmax(0,1fr) auto",
            gap: "36px",
            alignItems: "center",
          }}
        >
          <p style={{ font: "300 64px/1 Montserrat,Arial,sans-serif", letterSpacing: "-0.04em" }}>{cur.code}</p>
          <div>
            <h3 style={{ font: "500 21px/1.25 Montserrat,Arial,sans-serif" }}>{cur.name}</h3>
            <p style={{ marginTop: "8px", fontSize: "15.5px", lineHeight: "1.55", color: "#333" }}>{cur.what}</p>
          </div>
          <dl style={{ fontSize: "14px", lineHeight: "1.45" }}>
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
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", alignItems: "flex-start" }}>
            <Link className="btn btn-primary" href={routes.devis}>
              Demander une étude <Icon name="arrow" />
            </Link>
            <Link className="explore" href={cur.href}>
              <span className="lbl">{cur.status === "publiee" ? "Lire la fiche complète" : "Voir les assurances"}</span>
              <span className="arr">
                <Icon name="arrow-sm" />
              </span>
            </Link>
          </div>
        </div>
        <div
          style={{
            marginTop: "28px",
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr) auto",
            gap: "24px",
            alignItems: "center",
          }}
        >
          <p className="t-cap" style={{ color: "#B3B3B3", maxWidth: "720px" }}>
            Lecture indicative, à valider. Aucune garantie n&apos;est automatique : chacune dépend de l&apos;étude du
            dossier et de l&apos;acceptation par l&apos;assureur ou le garant.
          </p>
          <Link className="btn btn-glass" href={routes.devis}>
            Je ne sais pas quoi choisir <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
