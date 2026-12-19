import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "FAQ assurance dommages-ouvrage et caution GFA",
  description:
    "Questions fréquentes sur la dommages-ouvrage (obligation, coût, décennale), la caution GFA, les délais et les pièces à fournir pour une étude.",
  path: "/questions-frequentes",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits = "Échafaudage : Robert Brisley, CC BY 4.0 ; Bureau : Liilia Moroz, CC0";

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
        name: "Questions fréquentes",
        item: absoluteUrl("/questions-frequentes"),
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "L'assurance dommages-ouvrage est-elle obligatoire ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, pour le maître d'ouvrage, avant l'ouverture du chantier.",
        },
      },
      {
        "@type": "Question",
        name: "Combien coûte une dommages-ouvrage ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le prix dépend du coût de construction, de l'ouvrage et des entreprises. Proposition après étude.",
        },
      },
      {
        "@type": "Question",
        name: "Quelle différence avec la garantie décennale ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La décennale couvre l'entreprise ; la DO préfinance les réparations pour le maître d'ouvrage.",
        },
      },
      {
        "@type": "Question",
        name: "Qu'est-ce que la GFA et quand faut-il la demander ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Une caution exigée pour vendre en VEFA, à demander avant les premières signatures.",
        },
      },
      {
        "@type": "Question",
        name: "Qui délivre la GFA ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Une banque ou un assureur caution.",
        },
      },
      {
        "@type": "Question",
        name: "Quelles informations fournir pour une étude ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le permis, le coût des travaux, les entreprises et leurs attestations.",
        },
      },
    ],
  },
];
