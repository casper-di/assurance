import { routes } from "@/common/config/routes";

export type Metier = { slug: string; name: string; status: "publiee" | "brouillon"; href: string };

export const metiers: Metier[] = [
  { slug: "promoteur-immobilier", name: "Promoteur immobilier", status: "publiee", href: routes.promoteur },
  { slug: "marchand-de-biens", name: "Marchand de biens", status: "brouillon", href: routes.metiers },
  { slug: "maitre-ouvrage-lotisseur", name: "Maître d'ouvrage, lotisseur", status: "brouillon", href: routes.metiers },
];

export const metiersPublies = metiers.filter((m) => m.status === "publiee");
