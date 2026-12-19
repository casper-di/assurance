import type { Metadata } from "next";
import { absoluteUrl, site } from "@/common/config/site";

export type PageMeta = {
  /** Titre SEO, 60 caractères au plus, sans le nom de la marque (ajouté par le gabarit). */
  title: string;
  /** Meta description, 160 caractères au plus. */
  description: string;
  path: string;
  /** Page exclue des moteurs (mentions légales, 404). */
  noindex?: boolean;
};

export function buildMetadata({ title, description, path, noindex }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${site.name}`;
  const index = site.allowIndexing && !noindex;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: { index, follow: index },
    openGraph: {
      type: "website",
      locale: site.locale,
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og-image.jpg"] },
  };
}
