import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Contact : courtier en assurance construction",
  description:
    "Contactez le cabinet de courtage en assurance construction par téléphone, e-mail ou formulaire. Votre message arrive directement à votre interlocuteur.",
  path: "/contact",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits = "Téléphone : Shixart1985, CC BY 2.0 ; Bureau : Luke Chesser, CC0";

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
        name: "Contact",
        item: absoluteUrl("/contact"),
      },
    ],
  },
];
