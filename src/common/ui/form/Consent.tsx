"use client";

import type { CSSProperties, ReactNode } from "react";
import { errorProps, useFormContext } from "./FormContext";
import { FieldError } from "./FieldError";

type Props = { name?: string; id: string; className?: string; style?: CSSProperties; children: ReactNode };

/** Case à cocher de consentement, obligatoire. L'erreur s'affiche sous la case. */
export function Consent({ name = "consentement", id, className = "chk", style, children }: Props) {
  const { errors, recheck } = useFormContext();
  const error = errors[name];
  return (
    <>
      <label className={className} style={style}>
        <input
          type="checkbox"
          id={id}
          name={name}
          data-rule="consent"
          data-required="true"
          aria-required
          {...errorProps(error, id)}
          onChange={(e) => recheck(name, e.currentTarget.checked ? "on" : "", "consent", true)}
        />
        {children}
      </label>
      <FieldError id={id} message={error} />
    </>
  );
}
