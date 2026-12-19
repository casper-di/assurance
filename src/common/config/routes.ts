/** Toutes les adresses du site, à un seul endroit. */
export const routes = {
  accueil: "/",
  garanties: "/garanties",
  dommagesOuvrage: "/garanties/dommages-ouvrage",
  cautionGfa: "/caution-gfa",
  metiers: "/metiers",
  promoteur: "/metiers/promoteur-immobilier",
  cabinet: "/cabinet",
  contact: "/contact",
  faq: "/questions-frequentes",
  devis: "/demande-de-devis",
  mentions: "/mentions-legales",
} as const;

export type RouteKey = keyof typeof routes;

/** Anciennes adresses du prototype statique, redirigées en 301 (voir next.config.ts). */
export const legacyRedirects: Record<string, string> = {
  "/index.html": routes.accueil,
  "/assurances.html": routes.garanties,
  "/dommages-ouvrage.html": routes.dommagesOuvrage,
  "/caution-gfa.html": routes.cautionGfa,
  "/metiers.html": routes.metiers,
  "/promoteur-immobilier.html": routes.promoteur,
  "/cabinet.html": routes.cabinet,
  "/contact.html": routes.contact,
  "/faq.html": routes.faq,
  "/demande-etude.html": routes.devis,
  "/mentions-legales.html": routes.mentions,
};
