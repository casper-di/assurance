/** Schéma de la demande de devis, partagé entre le formulaire (client) et l'API (serveur). Sans dépendance. */

export const PROFILES = ['promoteur', 'marchand-de-biens', 'maitre-ouvrage', 'lotisseur', 'amo', 'autre'] as const;
export type Profile = (typeof PROFILES)[number];

export interface LeadInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  profile: Profile | '';
  guarantee: string;
  message: string;
  consent: boolean;
  website?: string; // piège à robots : doit rester vide
  source?: string;  // page d'origine
}

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/;

/** Ramène une saisie quelconque (corps JSON reçu par l'API) à la forme attendue : jamais d'exception. */
export function normalizeLead(raw: unknown): LeadInput {
  const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const str = (k: string) => (typeof o[k] === 'string' ? (o[k] as string) : '');
  return {
    name: str('name'), company: str('company'), email: str('email'), phone: str('phone'),
    profile: str('profile') as LeadInput['profile'], guarantee: str('guarantee'), message: str('message'),
    consent: o.consent === true, website: str('website'), source: str('source'),
  };
}

export function validateLead(raw: LeadInput): LeadErrors {
  const input = normalizeLead(raw);
  const e: LeadErrors = {};
  if (input.name.trim().length < 2) e.name = 'Indiquez votre nom.';
  if (input.company.trim().length < 2) e.company = 'Indiquez le nom de votre société.';
  if (!EMAIL.test(input.email.trim())) e.email = 'Saisissez une adresse e-mail valide, par exemple nom@societe.fr.';
  if (!PHONE.test(input.phone.trim())) e.phone = 'Saisissez un numéro français à 10 chiffres, par exemple 01 23 45 67 89.';
  if (!input.profile || !PROFILES.includes(input.profile)) e.profile = 'Choisissez votre activité.';
  if (input.message.length > 2000) e.message = 'Votre message dépasse 2 000 caractères.';
  if (!input.consent) e.consent = 'Votre accord est nécessaire pour traiter la demande.';
  return e;
}

export const isValid = (e: LeadErrors) => Object.keys(e).length === 0;
