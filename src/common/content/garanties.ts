import { routes } from "@/common/config/routes";

/** Étapes d'une opération immobilière, dans l'ordre. */
export const phases = [
  "Terrain et montage",
  "Lancement et commercialisation",
  "Chantier",
  "Livraison et après",
] as const;

/** n : non concernée · s : à souscrire · sc : souscription et début de couverture · c : période couverte */
export type Cell = "n" | "s" | "sc" | "c";

export type Garantie = {
  code: string;
  slug: string;
  name: string;
  cells: [Cell, Cell, Cell, Cell];
  what: string;
  who: string;
  when: string;
  /** Une garantie « publiee » a sa propre fiche et sa ligne dans le sitemap. */
  status: "publiee" | "brouillon";
  href: string;
};

export const garanties: Garantie[] = [
  {
    code: "DO",
    slug: "dommages-ouvrage",
    name: "Dommages-ouvrage",
    cells: ["n", "n", "s", "c"],
    what: "Préfinance la réparation de certains dommages de nature décennale, sans attendre la recherche des responsabilités. [Formulation à valider]",
    who: "Maîtres d'ouvrage, promoteurs, marchands de biens.",
    when: "À souscrire avant l'ouverture du chantier. [À valider]",
    status: "publiee",
    href: routes.dommagesOuvrage,
  },
  {
    code: "CNR",
    slug: "constructeur-non-realisateur",
    name: "Constructeur non réalisateur",
    cells: ["n", "n", "s", "c"],
    what: "Couvre la responsabilité décennale de celui qui fait construire pour vendre sans réaliser lui-même les travaux.",
    who: "Promoteurs, marchands de biens selon les opérations.",
    when: "Avant l'ouverture du chantier. [À valider]",
    status: "brouillon",
    href: routes.garanties,
  },
  {
    code: "TRC",
    slug: "tous-risques-chantier",
    name: "Tous risques chantier",
    cells: ["n", "n", "sc", "n"],
    what: "Couvre certains dommages matériels subis par l'ouvrage pendant les travaux, selon les conditions du contrat.",
    who: "Maîtres d'ouvrage, promoteurs.",
    when: "Pour la durée des travaux. [À valider]",
    status: "brouillon",
    href: routes.garanties,
  },
  {
    code: "RCMO",
    slug: "rc-maitre-ouvrage",
    name: "Responsabilité civile maître d'ouvrage",
    cells: ["n", "n", "sc", "n"],
    what: "Couvre certains dommages causés à des tiers du fait de l'opération, selon les conditions du contrat.",
    who: "Maîtres d'ouvrage.",
    when: "Pendant l'opération. [À valider]",
    status: "brouillon",
    href: routes.garanties,
  },
  {
    code: "RC Pro",
    slug: "rc-pro",
    name: "Responsabilité civile professionnelle",
    cells: ["sc", "c", "c", "c"],
    what: "Couvre certaines conséquences des dommages causés à des tiers dans le cadre de l'activité, selon les conditions du contrat.",
    who: "Marchands de biens, lotisseurs, AMO et autres professionnels.",
    when: "Pour l'ensemble de l'activité. [À valider]",
    status: "brouillon",
    href: routes.garanties,
  },
];

export const garantiesPubliees = garanties.filter((g) => g.status === "publiee");

const subscribes = (c: Cell) => c === "s" || c === "sc";
const covers = (c: Cell) => c === "c" || c === "sc";

/** Garanties à souscrire à une étape donnée. */
export const aSouscrire = (step: number) => garanties.filter((g) => subscribes(g.cells[step]));
/** Garanties qui couvrent déjà l'opération à une étape donnée. */
export const enCouverture = (step: number) => garanties.filter((g) => covers(g.cells[step]));
/** Étape à laquelle une garantie se souscrit (-1 si aucune). */
export const etapeDeSouscription = (g: Garantie) => g.cells.findIndex(subscribes);
/** Étapes couvertes par une garantie, en toutes lettres. */
export const periodeCouverte = (g: Garantie) => g.cells.flatMap((c, i) => (covers(c) ? [phases[i]] : [])).join(", ");
