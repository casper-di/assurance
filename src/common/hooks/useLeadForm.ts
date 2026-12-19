"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { isStaticExport } from "@/common/config/site";
import type { LeadKind } from "@/common/lib/leads/kinds";
import { checkValue, messages, type FieldRule } from "@/common/lib/leads/validation";
import type { FormContextValue, FormStatus } from "@/common/ui/form/FormContext";
import { prefersReducedMotion } from "./useReducedMotion";

/** Sans serveur (GitHub Pages), l'envoi part vers un service externe ; vide : mode démonstration. */
const endpoint = isStaticExport ? process.env.NEXT_PUBLIC_LEAD_ENDPOINT : "/api/lead";

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Vérifie les champs d'une zone (le formulaire entier ou une étape) et renvoie les erreurs. */
function collectErrors(scope: HTMLElement) {
  const errors: Record<string, string> = {};
  let first: HTMLElement | null = null;
  scope.querySelectorAll<Control>("[data-rule]").forEach((el) => {
    if (el.closest("[hidden]")) return;
    const rule = el.dataset.rule as FieldRule;
    const required = el.dataset.required === "true";
    const value = el instanceof HTMLInputElement && el.type === "checkbox" ? (el.checked ? "on" : "") : el.value;
    const msg = checkValue(value, rule, required);
    if (msg) {
      errors[el.name] = msg;
      first ??= el;
    }
  });
  scope.querySelectorAll<HTMLElement>("[data-pick]").forEach((group) => {
    if (group.closest("[hidden]") || group.querySelector("input:checked")) return;
    errors[`pick:${group.dataset.pick}`] = messages.pick;
    first ??= group.querySelector("input");
  });
  return { errors, first: first as HTMLElement | null };
}

/** Lit les valeurs du formulaire ; les cases cochées du même nom deviennent une liste. */
function readFields(form: HTMLFormElement) {
  const fields: Record<string, string | string[]> = {};
  for (const [key, value] of new FormData(form)) {
    if (typeof value !== "string" || key === "website") continue;
    const prev = fields[key];
    fields[key] = prev === undefined ? value : Array.isArray(prev) ? [...prev, value] : [prev, value];
  }
  return fields;
}

const focusFirst = (el: HTMLElement | null) => {
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
};

/** Toute la logique des formulaires : vérification, envoi à /api/lead, étapes, confirmation. */
export function useLeadForm(kind: LeadKind) {
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<"forward" | "back" | null>(null);
  const [round, setRound] = useState(0);

  const showErrors = useCallback((next: Record<string, string>, first: HTMLElement | null) => {
    setErrors(next);
    setShowSummary(!!first);
    focusFirst(first);
    return !first;
  }, []);

  const clearError = useCallback((name: string) => {
    setErrors((prev) => {
      if (!(name in prev)) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const recheck = useCallback(
    (name: string, value: string, rule: FieldRule, required: boolean) => {
      if (!checkValue(value, rule, required)) clearError(name);
    },
    [clearError],
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (status === "sending") return;
    const { errors: next, first } = collectErrors(form);
    if (!showErrors(next, first)) return;
    const website = new FormData(form).get("website") ?? "";
    // Sans l'API, le champ piège est vérifié ici : on confirme au robot sans rien transmettre.
    if (isStaticExport && website) return setStatus("sent");
    if (!endpoint) return setStatus("demo");
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          kind,
          page: pathname,
          fields: readFields(form),
          website,
        }),
        signal: AbortSignal.timeout(15_000),
      });
      const data = (await res.json().catch(() => ({}))) as { demo?: boolean };
      if (res.ok) setStatus(data.demo ? "demo" : "sent");
      else setStatus(res.status === 429 ? "limited" : "error");
    } catch {
      setStatus("error");
    }
  };

  const next = useCallback(
    (from: HTMLElement) => {
      const current = from.closest<HTMLElement>("[data-step]");
      if (!current) return;
      const { errors: errs, first } = collectErrors(current);
      if (!showErrors(errs, first)) return;
      setDirection("forward");
      setStep(Number(current.dataset.step) + 1);
    },
    [showErrors],
  );

  const prev = useCallback(() => {
    setShowSummary(false);
    setErrors({});
    setDirection("back");
    setStep((s) => Math.max(1, s - 1));
  }, []);

  // À chaque changement d'étape : focus sur son titre et retour en haut du formulaire.
  useEffect(() => {
    if (!direction || !formRef.current) return;
    formRef.current.querySelector<HTMLElement>(`[data-step="${step}"] h2`)?.focus({ preventScroll: true });
    formRef.current
      .closest("section")
      ?.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [step, direction]);

  const reset = () => {
    setErrors({});
    setShowSummary(false);
    setStatus("idle");
    setStep(1);
    setDirection(null);
    setRound((r) => r + 1);
  };

  const summary = showSummary ? Object.keys(errors).length : 0;

  const context: FormContextValue = useMemo(
    () => ({ errors, summary, status, step, direction, recheck, clearError, next, prev }),
    [errors, summary, status, step, direction, recheck, clearError, next, prev],
  );

  return { formRef, onSubmit, context, status, reset, round };
}
