import type { MetadataRoute } from 'next';
import { siteConfig } from '@config/site';
import { routes } from '@config/routes';
import { publishedGuarantees, publishedProfessions } from '@content/index';

export const dynamic = 'force-static';

/** Sitemap généré depuis les contenus publiés : une nouvelle garantie ou un nouveau métier y entre automatiquement. */
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${siteConfig.url}${p === '/' ? '' : p}`;
  const now = new Date();
  return [
    { url: u(routes.home()), lastModified: now, priority: 1 },
    { url: u(routes.guarantees()), lastModified: now, priority: 0.9 },
    ...publishedGuarantees().map((g) => ({ url: u(routes.guarantee(g.slug)), lastModified: now, priority: 0.8 })),
    { url: u(routes.professions()), lastModified: now, priority: 0.8 },
    ...publishedProfessions().map((p) => ({ url: u(routes.profession(p.slug)), lastModified: now, priority: 0.7 })),
    { url: u(routes.firm()), lastModified: now, priority: 0.6 },
    { url: u(routes.faq()), lastModified: now, priority: 0.6 },
    { url: u(routes.contact()), lastModified: now, priority: 0.5 },
    { url: u(routes.quote()), lastModified: now, priority: 0.5 },
  ];
}
