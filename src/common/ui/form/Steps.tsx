"use client";

import type { CSSProperties, ReactNode } from "react";
import { useFormContext } from "./FormContext";

type StepProps = { n: number; className?: string; style?: CSSProperties; children: ReactNode };

/** Une étape d'un formulaire en plusieurs temps. Seule l'étape en cours est visible. */
export function Step({ n, className = "step", style, children }: StepProps) {
  const { step, direction } = useFormContext();
  const on = step === n;
  const anim = on && direction ? (direction === "back" ? " enter-back" : " enter") : "";
  return (
    <div className={className + anim} style={style} data-step={n} hidden={!on}>
      {children}
    </div>
  );
}

type NavProps = { className?: string; style?: CSSProperties; children: ReactNode };

export function StepNext({ className, style, children }: NavProps) {
  const { next } = useFormContext();
  return (
    <button type="button" className={className} style={style} onClick={(e) => next(e.currentTarget)}>
      {children}
    </button>
  );
}

export function StepPrev({ className, style, children }: NavProps) {
  const { prev } = useFormContext();
  return (
    <button type="button" className={className} style={style} onClick={prev}>
      {children}
    </button>
  );
}
