"use client";

import type { CSSProperties, ReactNode } from "react";
import { useFormContext } from "./FormContext";

type Props = { name: string; className?: string; style?: CSSProperties; children: ReactNode };

/** Groupe de cases à cocher dont au moins une doit être cochée. */
export function PickGroup({ name, className, style, children }: Props) {
  const { errors, clearError } = useFormContext();
  const key = `pick:${name}`;
  return (
    <fieldset className={className} style={style} data-pick={name} onChange={() => clearError(key)}>
      {children}
      {errors[key] && <p className="f-err">{errors[key]}</p>}
    </fieldset>
  );
}
