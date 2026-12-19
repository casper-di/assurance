"use client";

import { brand } from "@/common/content/brand";
import { summaryText } from "@/common/lib/leads/validation";
import { useFormContext } from "./FormContext";

/** Résumé au-dessus du bouton : nombre de champs à corriger, ou échec de l'envoi. */
export function FormSummary() {
  const { summary, status } = useFormContext();
  let text = "";
  if (summary) text = summaryText(summary);
  else if (status === "error")
    text = `Votre demande n’est pas partie. Réessayez, ou appelez le cabinet au ${brand.phone.display}.`;
  else if (status === "limited")
    text = `Trop d’envois en peu de temps. Réessayez dans une minute, ou appelez le cabinet au ${brand.phone.display}.`;
  if (!text) return null;
  return (
    <p className="f-sum" role="alert">
      {text}
    </p>
  );
}
