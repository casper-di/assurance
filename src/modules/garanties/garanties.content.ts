import type { PageMeta } from "@/common/lib/seo/metadata";
import { absoluteUrl } from "@/common/config/site";
import type { JsonLdObject } from "@/common/lib/seo/jsonld";

/** Titre et description de la page pour les moteurs de recherche. */
export const meta: PageMeta = {
  title: "Assurances construction : DO, CNR, TRC, RC Pro",
  description:
    "Les 5 assurances construction et la caution GFA, et à quel moment les souscrire : dommages-ouvrage, CNR, tous risques chantier, RC maître d'ouvrage, RC Pro.",
  path: "/garanties",
};

/** Crédits des photos de la page, affichés dans le pied de page. */
export const credits =
  "Grues : Guilhem Vellut, CC BY 2.0 ; Logements : Mathis73, CC BY-SA 4.0 ; Plan : Anthony Ruijtenbeek, CC BY-SA 4.0 ; Ouvriers : Boudoirphotographyguide, CC BY 4.0 ; Chantier de rue : Fons Heijnsbroek, CC0 ; Chantier : Guilhem Vellut, CC BY 2.0";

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
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Assurance construction",
    name: "Assurance construction",
    provider: {
      "@id": absoluteUrl("/") + "#cabinet",
    },
    areaServed: {
      "@type": "Country",
      name: "France",
    },
    url: absoluteUrl("/garanties"),
  },
];
