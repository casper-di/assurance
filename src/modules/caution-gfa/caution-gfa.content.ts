import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Garantie financière d'achèvement (GFA) en VEFA",
  description:
    "Garantie financière d'achèvement pour vendre en VEFA : rôle de la caution, calendrier et pièces à préparer avant les premières ventes. Demandez votre GFA.",
  path: "/caution-gfa",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits =
  "Grue : Wilfredo Rodríguez, CC0 ; Tour : RHaworth, CC BY-SA 3.0 ; Résidence : Retired electrician, CC0 ; Plan bleu : Wikimedia Commons, CC0 ; Coulage : Lynngarrison9221, CC BY-SA 4.0";

/** Données structurées propres à la page (le cabinet et le site sont posés dans app/layout.tsx). */
export const jsonLd: JsonLdObject[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Caution GFA",
        item: absoluteUrl("/caution-gfa"),
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Garantie financière d'achèvement",
    name: "Garantie financière d'achèvement",
    provider: {
      "@id": absoluteUrl("/") + "#cabinet",
    },
    areaServed: {
      "@type": "Country",
      name: "France",
    },
    url: absoluteUrl("/caution-gfa"),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Qu'est-ce que la garantie financière d'achèvement ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Une caution donnée par une banque ou un assureur : si le promoteur ne peut pas finir l'immeuble, le garant finance son achèvement pour les acquéreurs.",
        },
      },
      {
        "@type": "Question",
        name: "La GFA est-elle obligatoire en VEFA ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, le promoteur doit la fournir avant la signature d'une vente en l'état futur d'achèvement.",
        },
      },
      {
        "@type": "Question",
        name: "Qui délivre la GFA ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Une banque ou une compagnie d'assurance qui se porte caution.",
        },
      },
      {
        "@type": "Question",
        name: "Quand la GFA prend-elle fin ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "À l'achèvement de l'immeuble, une fois celui-ci constaté. Les assurances construction prennent alors le relais.",
        },
      },
    ],
  },
];
