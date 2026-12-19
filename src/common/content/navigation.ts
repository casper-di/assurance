import { routes } from "@/common/config/routes";

export type NavItem = { label: string; href: string };

/** Menu principal (header et menu mobile). */
export const mainNav: NavItem[] = [
  { label: "Assurances", href: routes.garanties },
  { label: "Caution GFA", href: routes.cautionGfa },
  { label: "Votre métier", href: routes.metiers },
  { label: "Le cabinet", href: routes.cabinet },
  { label: "FAQ", href: routes.faq },
  { label: "Contact", href: routes.contact },
];

export const ctaNav: NavItem = { label: "Demander un devis", href: routes.devis };

/** Une adresse est « active » si c'est la page courante ou l'une de ses sous-pages. */
export const isActive = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
