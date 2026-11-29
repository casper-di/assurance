import { siteConfig } from '@config/site';
import { orUndefined } from '../utils/placeholder';
import type { Brand, Contact, FaqItem, LegalInfo } from '../types/content';

/** Générateurs de données structurées schema.org. Les valeurs [à valider] sont omises automatiquement. */

const abs = (path: string) => `${siteConfig.url}${path}`;
const ORG_ID = () => abs('/#organisation');

export function organizationLd(brand: Brand, contact: Contact, legal: LegalInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID(),
    name: orUndefined(brand.name),
    legalName: orUndefined(brand.legalName),
    description: orUndefined(brand.description),
    url: siteConfig.url,
    logo: brand.logo ? abs(brand.logo) : undefined,
    telephone: orUndefined(contact.phoneE164),
    email: orUndefined(contact.email),
    areaServed: orUndefined(contact.serviceArea),
    address: orUndefined(contact.address.street) && {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      postalCode: orUndefined(contact.address.postalCode),
      addressLocality: orUndefined(contact.address.city),
      addressCountry: contact.address.country,
    },
    identifier: orUndefined(legal.orias) && { '@type': 'PropertyValue', propertyID: 'ORIAS', value: legal.orias },
  };
}

export function websiteLd(brand: Brand) {
  return { '@context': 'https://schema.org', '@type': 'WebSite', url: siteConfig.url, name: orUndefined(brand.name), inLanguage: 'fr-FR', publisher: { '@id': ORG_ID() } };
}

export function serviceLd(s: { name: string; description: string; path: string; audience?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: abs(s.path),
    areaServed: { '@type': 'Country', name: 'France' },
    provider: { '@id': ORG_ID() },
    audience: s.audience?.length ? s.audience.map((a) => ({ '@type': 'BusinessAudience', name: a })) : undefined,
  };
}

/** N'inclut que les questions validées : une FAQ à valider ne doit pas apparaître dans les résultats enrichis. */
export function faqLd(items: FaqItem[]) {
  const ok = items.filter((i) => i.validated);
  if (!ok.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ok.map((i) => ({ '@type': 'Question', name: i.question, acceptedAnswer: { '@type': 'Answer', text: i.answer } })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.path) })),
  };
}
