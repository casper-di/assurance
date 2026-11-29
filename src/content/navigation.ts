import { routes } from '@config/routes';
import type { NavItem } from '@lib/types/content';
import { publishedGuarantees } from './guarantees';
import { publishedProfessions } from './professions';

export const mainNav: NavItem[] = [
  { label: 'Garanties', href: routes.guarantees(), children: publishedGuarantees().map((g) => ({ label: g.name, href: routes.guarantee(g.slug) })) },
  { label: 'Votre métier', href: routes.professions(), children: publishedProfessions().map((p) => ({ label: p.name, href: routes.profession(p.slug) })) },
  { label: 'Le cabinet', href: routes.firm() },
  { label: 'FAQ', href: routes.faq() },
  { label: 'Contact', href: routes.contact() },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  { title: 'Garanties', items: publishedGuarantees().map((g) => ({ label: g.name, href: routes.guarantee(g.slug) })) },
  { title: 'Votre métier', items: publishedProfessions().map((p) => ({ label: p.name, href: routes.profession(p.slug) })) },
  { title: 'Le cabinet', items: [
    { label: 'Présentation', href: routes.firm() }, { label: 'Questions fréquentes', href: routes.faq() },
    { label: 'Contact', href: routes.contact() }, { label: 'Demander un devis', href: routes.quote() },
  ] },
];

export const legalNav: NavItem[] = [
  { label: 'Mentions légales', href: routes.legal() },
  { label: 'Confidentialité', href: routes.privacy() },
];
