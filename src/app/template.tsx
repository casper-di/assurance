import type { ReactNode } from "react";

/** Recréé à chaque changement de page : fondu d'entrée léger (désactivé si animations réduites). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
