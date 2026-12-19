import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Devis assurance construction et dommages-ouvrage",
  description:
    "Demandez un devis d'assurance construction en 3 étapes : votre opération, le chantier, vos coordonnées. DO, CNR, TRC, RC et caution GFA étudiées ensemble.",
  path: "/demande-de-devis",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits = "Grues : Guilhem Vellut, CC BY 2.0 ; Bureau : Sam X, CC0";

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
        name: "Demande d'étude",
        item: absoluteUrl("/demande-de-devis"),
      },
    ],
  },
];
