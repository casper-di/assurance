"use client";

import { useState } from "react";
import {
  aSouscrire,
  enCouverture,
  etapeDeSouscription,
  garanties,
  periodeCouverte,
  phases,
  type Garantie,
} from "@/common/content/garanties";

/** Première garantie à montrer pour une étape : une à souscrire, sinon une qui couvre déjà. */
const premiere = (step: number) => garanties.indexOf(aSouscrire(step)[0] ?? enCouverture(step)[0]);

/** Étape affichée et garantie sélectionnée dans le bloc « 5 assurances, 4 étapes ». */
export function useFicheGarantie(initialStep = 2) {
  const [step, setStep] = useState(initialStep);
  const [sel, setSel] = useState(() => premiere(initialStep));

  const go = (j: number) => {
    const n = (j + phases.length) % phases.length;
    setStep(n);
    setSel(premiere(n));
  };

  const g: Garantie = garanties[sel];
  const si = etapeDeSouscription(g);

  return {
    step,
    go,
    selected: g,
    select: (code: string) => setSel(garanties.findIndex((x) => x.code === code)),
    isSelected: (code: string) => g.code === code,
    /** Étape où la garantie sélectionnée se souscrit (marquée en or sur la frise). */
    subscribeStep: si,
    fiche: { sub: si >= 0 ? phases[si] : "—", cover: periodeCouverte(g) },
  };
}

export const noSubText = (step: number) => (step === 1 ? "Caution GFA à part, voir plus bas" : "Rien de nouveau");
