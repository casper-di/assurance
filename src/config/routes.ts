/** Construction centralisée des URL : une seule source pour les liens internes, le sitemap et le fil d'Ariane. */
export const routes = {
  home: () => '/',
  guarantees: () => '/garanties',
  guarantee: (slug: string) => `/garanties/${slug}`,
  professions: () => '/metiers',
  profession: (slug: string) => `/metiers/${slug}`,
  firm: () => '/cabinet',
  contact: () => '/contact',
  quote: () => '/demande-de-devis',
  faq: () => '/questions-frequentes',
  legal: () => '/mentions-legales',
  privacy: () => '/confidentialite',
} as const;
