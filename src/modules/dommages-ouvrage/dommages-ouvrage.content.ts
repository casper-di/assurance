import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Assurance dommages-ouvrage : prix et obligation",
  description:
    "Assurance dommages-ouvrage : qui doit la souscrire, quand, ce qu'elle couvre pendant 10 ans, les pièces à fournir et ce qui fait son prix. Demandez une étude.",
  path: "/garanties/dommages-ouvrage",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits =
  "Chantier en bord de quai : Wikimedia Commons, CC0 ; Immeubles : Adam.J.W.C., CC BY-SA 3.0 ; Mur : JonRichfield, CC BY-SA 3.0 ; Travaux : Wpcpey, CC BY-SA 4.0 ; Immeuble en chantier : Wikimedia Commons, CC0 ; Échafaudage : Robert Brisley, CC BY 4.0";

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
        name: "Assurances",
        item: absoluteUrl("/garanties"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Dommages-ouvrage",
        item: absoluteUrl("/garanties/dommages-ouvrage"),
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Assurance dommages-ouvrage",
    name: "Assurance dommages-ouvrage",
    provider: {
      "@id": absoluteUrl("/") + "#cabinet",
    },
    areaServed: {
      "@type": "Country",
      name: "France",
    },
    url: absoluteUrl("/garanties/dommages-ouvrage"),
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
          text: "Oui. Le maître d'ouvrage doit la souscrire avant l'ouverture du chantier (article L242-1 du Code des assurances).",
        },
      },
      {
        "@type": "Question",
        name: "Combien coûte une assurance dommages-ouvrage ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Le prix dépend du coût de construction, de la nature de l'ouvrage et des garanties des entreprises. Le cabinet vous donne une proposition après étude du dossier.",
        },
      },
      {
        "@type": "Question",
        name: "Quelle différence entre dommages-ouvrage et garantie décennale ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La décennale couvre la responsabilité de chaque entreprise. La dommages-ouvrage protège le maître d'ouvrage : elle paie d'abord les réparations, puis se retourne contre les responsables.",
        },
      },
      {
        "@type": "Question",
        name: "Combien de temps dure la garantie ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Dix ans à partir de la réception des travaux.",
        },
      },
    ],
  },
];
