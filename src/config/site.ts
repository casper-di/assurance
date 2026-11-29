/** Configuration technique du site (futur package `@marque/config`). Aucun texte éditorial ici. */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  basePath,
  locale: 'fr_FR',
  lang: 'fr',
  /** Tant que les contenus [à valider] ne sont pas validés, tout le site est en noindex. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true',
  defaultOgImage: '/og/default.jpg',
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || undefined,
} as const;

/** Ajoute le préfixe du site de projet GitHub Pages aux ressources publiques. */
export const assetPath = (path: string) => `${basePath}${path}`;

export const serverConfig = {
  leadWebhookUrl: process.env.LEAD_WEBHOOK_URL || undefined,
} as const;
