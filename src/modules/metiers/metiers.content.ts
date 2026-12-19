import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Assurance construction par métier",
  description:
    "Promoteur, marchand de biens, maître d'ouvrage ou lotisseur : les assurances construction et la caution à prévoir selon votre métier et votre opération.",
  path: "/metiers",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits =
  "Grue : Jean-Pierre Bazard, CC BY 4.0 ; Logements : Frank Eritt, CC BY-SA 4.0 ; Rénovation : VSchagow, CC BY-SA 4.0 ; Maisons neuves : Geolina163, CC BY-SA 4.0 ; Lotissement : Abdoucondorcet, CC0";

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
    ],
  },
];
