/** Types de contenus partagés (futur package `@marque/types`). */

export type PublicationStatus = 'published' | 'draft';

export interface SeoFields {
  title: string;
  description: string;
  ogImage?: string;
}

export interface Phase { id: string; name: string; shortName: string; }

/** Rôle d'une garantie sur une phase : n = non concernée, s = souscription, sc = souscription + début de couverture, c = couverture. */
export type PhaseRole = 'n' | 's' | 'sc' | 'c';

export interface Guarantee {
  slug: string;
  code: string;
  name: string;
  summary: string;
  what: string;
  who: string;
  when: string;
  phases: PhaseRole[];
  professions: string[];        // slugs de métiers
  related: string[];            // slugs de garanties liées
  faq: string[];                // ids de FAQ
  seo: SeoFields;
  status: PublicationStatus;
}

export interface Profession {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  intro: string;
  guarantees: string[];          // slugs de garanties
  image: { src: string; alt: string };
  seo: SeoFields;
  status: PublicationStatus;
}

export interface FaqItem { id: string; question: string; answer: string; validated: boolean; }

export interface NavItem { label: string; href: string; children?: NavItem[]; }

export interface Brand {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  logo?: string;
}

export interface Contact {
  phoneDisplay: string;
  phoneE164: string;
  email: string;
  address: { street: string; postalCode: string; city: string; country: string };
  hours: string;
  serviceArea: string;
}

export interface LegalInfo {
  status: string;
  orias: string;
  rcp: string;
  mediator: string;
  complaints: string;
  supervisor: string;
  siren: string;
  publisher: string;
  host: string;
  lastUpdated: string;
}
