"use client";

import { Fragment, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useLeadForm } from "@/common/hooks/useLeadForm";
import { confirmations, type LeadKind } from "@/common/lib/leads/kinds";
import { FormContext } from "@/common/ui/form/FormContext";
import { Icon } from "@/common/ui/Icon";

type Props = {
  kind: LeadKind;
  className?: string;
  style?: CSSProperties;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  children: ReactNode;
};

/**
 * Formulaire de demande. Tous les formulaires du site passent par lui :
 * mêmes règles de saisie, même envoi à /api/lead, même confirmation.
 */
export function LeadForm({ kind, children, ...rest }: Props) {
  const { formRef, onSubmit, context, status, reset, round } = useLeadForm(kind);
  const okRef = useRef<HTMLDivElement>(null);
  const done = status === "sent" || status === "demo";

  useEffect(() => {
    if (done) okRef.current?.focus({ preventScroll: true });
  }, [done]);

  if (done) {
    const { title, text } = confirmations[kind];
    return (
      <form {...rest}>
        <div className="f-ok" role="status" tabIndex={-1} ref={okRef}>
          <span className="ic">
            <Icon name="check-lg" />
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
          {status === "demo" && (
            <p className="demo">
              Mode démonstration : aucun service d’envoi n’est encore branché, rien n’a été transmis.
            </p>
          )}
          <button type="button" className="again" onClick={reset}>
            Faire une autre demande
          </button>
        </div>
      </form>
    );
  }

  return (
    <FormContext.Provider value={context}>
      <form {...rest} ref={formRef} noValidate onSubmit={onSubmit} aria-busy={status === "sending" || undefined}>
        <Fragment key={round}>{children}</Fragment>
        {/* Champ piège : invisible pour les personnes, rempli par les robots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      </form>
    </FormContext.Provider>
  );
}
