import type { Metadata } from 'next';
import { siteConfig } from '@config/site';

export interface PageSeo {
  title: string;
  description: string;
  path: string;            // chemin canonique, ex. "/garanties/dommages-ouvrage"
  ogImage?: string;
  noindex?: boolean;
}

/** Métadonnées d'une page : title, description, canonical, Open Graph et robots. */
export function buildMetadata({ title, description, path, ogImage, noindex }: PageSeo): Metadata {
  const url = `${siteConfig.url}${path === '/' ? '' : path}`;
  const image = ogImage ?? siteConfig.defaultOgImage;
  const index = siteConfig.allowIndexing && !noindex;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: siteConfig.locale, url, title, description, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  };
}
