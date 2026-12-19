"use client";

import { useReveal } from "@/common/hooks/useReveal";

/** Lance les animations d'entrée et de défilement de la page. N'affiche rien. */
export function PageAnimations() {
  useReveal();
  return null;
}
