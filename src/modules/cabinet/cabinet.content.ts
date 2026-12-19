import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Courtier en assurance construction : le cabinet",
  description:
    "Le cabinet de courtage en assurance construction et cautions : votre interlocuteur, sa façon de travailler, la fiche d'identité réglementaire (ORIAS, ACPR).",
  path: "/cabinet",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits = "Bureau : Jadon Barnes, CC0 ; Plan : Answir, CC BY-SA 4.0";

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
        name: "Le cabinet",
        item: absoluteUrl("/cabinet"),
      },
    ],
  },
];
