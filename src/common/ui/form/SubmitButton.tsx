"use client";

import type { CSSProperties, ReactNode } from "react";
import { useFormContext } from "./FormContext";

type Props = { className?: string; style?: CSSProperties; children: ReactNode };

/** Bouton d'envoi : passe en chargement pendant l'envoi. */
export function SubmitButton({ className, style, children }: Props) {
  const { status } = useFormContext();
  const sending = status === "sending";
  return (
    <button
      type="submit"
      className={sending ? `${className ?? ""} is-loading` : className}
      style={style}
      aria-disabled={sending || undefined}
    >
      {sending ? (
        <>
          <span className="spin" aria-hidden="true" /> Envoi en cours…
        </>
      ) : (
        children
      )}
    </button>
  );
}
