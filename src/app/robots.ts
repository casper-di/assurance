import type { MetadataRoute } from 'next';
import { siteConfig } from '@config/site';

export const dynamic = 'force-static';

/** Tant que NEXT_PUBLIC_ALLOW_INDEXING n'est pas "true", rien n'est indexé (préproduction). */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.allowIndexing) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
