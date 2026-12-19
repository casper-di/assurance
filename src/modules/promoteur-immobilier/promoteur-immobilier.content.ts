import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Assurance promoteur immobilier : GFA, DO, CNR",
  description:
    "Assurance du promoteur immobilier, étape par étape : GFA avant les ventes en VEFA, dommages-ouvrage et CNR avant le chantier, TRC et RC pendant les travaux.",
  path: "/metiers/promoteur-immobilier",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits =
  "Chantier de nuit : Tbatb, CC BY-SA 4.0 ; Échafaudages : VSchagow, CC BY-SA 4.0 ; Rue au crépuscule : VSchagow, CC BY-SA 4.0 ; Structure : SSJF01, CC0";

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
        name: "Votre métier",
        item: absoluteUrl("/metiers"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Promoteur immobilier",
        item: absoluteUrl("/metiers/promoteur-immobilier"),
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Assurance construction pour promoteur immobilier",
    name: "Assurance construction pour promoteur immobilier",
    provider: {
      "@id": absoluteUrl("/") + "#cabinet",
    },
    areaServed: {
      "@type": "Country",
      name: "France",
    },
    url: absoluteUrl("/metiers/promoteur-immobilier"),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Quelles garanties prévoir pour une opération de promotion ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "En général : la RC Pro pour l'activité, la GFA avant les ventes, la DO et la CNR avant le chantier, la TRC et la RCMO pendant les travaux. Le placement exact dépend de votre montage et se valide avec le cabinet.",
        },
      },
      {
        "@type": "Question",
        name: "Quand demander la GFA par rapport aux réservations ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Avant les premières signatures de VEFA.",
        },
      },
    ],
  },
];
