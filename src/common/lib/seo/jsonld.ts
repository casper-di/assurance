import { absoluteUrl, site } from "@/common/config/site";
import { brand } from "@/common/content/brand";

export type JsonLdObject = Record<string, unknown>;

/** Le cabinet et le site, présents sur toutes les pages (posés dans app/layout.tsx). */
export const organizationJsonLd = (): JsonLdObject[] => [
  {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": `${site.url}/#cabinet`,
    name: brand.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl("/og-image.jpg"),
    areaServed: { "@type": "Country", name: "France" },
    knowsLanguage: "fr",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#site`,
    url: absoluteUrl("/"),
    name: brand.name,
    inLanguage: "fr-FR",
    publisher: { "@id": `${site.url}/#cabinet` },
  },
];

/** Fil d'Ariane pour une page : [["Accueil", "/"], ["Contact", "/contact"]]. */
export const breadcrumbJsonLd = (items: [string, string][]): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

/** Retire les mentions « [à valider] » et les crochets avant de publier des données structurées. */
export const cleanForStructuredData = (text: string) =>
  text
    .replace(/\s*\[[^\]]*valider[^\]]*\]/gi, "")
    .replace(/[[\]]/g, "")
    .trim();
