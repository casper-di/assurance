import type { Brand, Contact, LegalInfo } from '@lib/types/content';

/** Informations de marque. Tout ce qui est entre crochets est à valider avec le cabinet. */
export const brand: Brand = {
  name: '[Marque]',
  legalName: '[Raison sociale]',
  tagline: 'Assurance construction et garanties financières pour vos opérations immobilières.',
  description:
    "Cabinet qui étudie les garanties des opérations immobilières : garantie financière d'achèvement, dommages-ouvrage, constructeur non réalisateur, tous risques chantier, responsabilité civile du maître d'ouvrage et responsabilité civile professionnelle.",
};

export const contact: Contact = {
  phoneDisplay: '[01 00 00 00 00]',
  phoneE164: '[+33100000000]',
  email: '[contact@domaine.fr]',
  address: { street: '[Adresse]', postalCode: '[Code postal]', city: '[Ville]', country: 'FR' },
  hours: "[Horaires d'appel à confirmer]",
  serviceArea: "[Zone d'intervention à confirmer]",
};

export const legal: LegalInfo = {
  status: "[Statut d'intermédiaire à valider]",
  orias: '[N° ORIAS à compléter]',
  rcp: '[Assureur et n° de contrat de RC professionnelle à compléter]',
  mediator: '[Médiateur à compléter]',
  complaints: '[Adresse ou e-mail dédié aux réclamations à compléter]',
  supervisor: '[Autorité de contrôle à compléter]',
  siren: '[SIREN à compléter]',
  publisher: '[Directeur de la publication à compléter]',
  host: '[Hébergeur : nom, adresse, téléphone]',
  lastUpdated: '[date]',
};

export const telHref = () => `tel:${contact.phoneE164.replace(/[\[\]\s]/g, '')}`;
export const mailHref = () => `mailto:${contact.email.replace(/[\[\]]/g, '')}`;
