"use client";

import { createContext, useContext } from "react";
import type { FieldRule } from "@/common/lib/leads/validation";

export type FormStatus = "idle" | "sending" | "sent" | "demo" | "error" | "limited";

export type FormContextValue = {
  errors: Record<string, string>;
  summary: number;
  status: FormStatus;
  step: number;
  direction: "forward" | "back" | null;
  /** Revérifie un champ pendant la saisie et retire son erreur dès qu'il est valide. */
  recheck: (name: string, value: string, rule: FieldRule, required: boolean) => void;
  clearError: (name: string) => void;
  next: (from: HTMLElement) => void;
  prev: () => void;
};

export const FormContext = createContext<FormContextValue | null>(null);

export function useFormContext(): FormContextValue {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("Ce champ doit être placé dans un <LeadForm>.");
  return ctx;
}

/** Attributs d'accessibilité d'un champ selon son erreur. */
export function errorProps(error: string | undefined, id: string) {
  return error ? { "aria-invalid": true as const, "aria-describedby": `err-${id}` } : {};
}
