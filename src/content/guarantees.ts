import type { Guarantee } from '@lib/types/content';

/** Garanties : une page par intention de recherche. Les formulations marquées [À valider] doivent être relues par le cabinet. */
export const guarantees: Guarantee[] = [
  {
    slug: 'garantie-financiere-achevement', code: 'GFA', name: "Garantie financière d'achèvement",
    summary: "Garantit le financement de l'achèvement de l'immeuble, notamment pour une vente en VEFA.",
    what: "La garantie financière d'achèvement assure aux acquéreurs que l'immeuble sera achevé, notamment dans le cadre d'une vente en l'état futur d'achèvement (VEFA). [Formulation à valider]",
    who: 'Promoteurs immobiliers.', when: 'Au lancement de la commercialisation. [À valider]',
    phases: ['n', 'sc', 'c', 'n'], professions: ['promoteur-immobilier'], related: ['assurance-dommages-ouvrage', 'constructeur-non-realisateur'], faq: ['gfa-quand'],
    seo: { title: "Garantie financière d'achèvement (GFA) pour promoteurs", description: "La GFA en VEFA : à quoi elle sert, qui la demande et à quel moment de l'opération. Étude de votre dossier par un interlocuteur dédié." },
    status: 'published',
  },
  {
    slug: 'assurance-dommages-ouvrage', code: 'DO', name: 'Assurance dommages-ouvrage',
    summary: 'Préfinance la réparation de certains dommages de nature décennale, sans attendre la recherche des responsabilités.',
    what: "L'assurance dommages-ouvrage préfinance la réparation de certains dommages de nature décennale, sans attendre la recherche des responsabilités. [Formulation et cadre légal à valider]",
    who: "Maîtres d'ouvrage, promoteurs, marchands de biens.", when: "À souscrire avant l'ouverture du chantier. [À valider]",
    phases: ['n', 'n', 's', 'c'], professions: ['promoteur-immobilier', 'marchand-de-biens', 'maitre-ouvrage'], related: ['constructeur-non-realisateur', 'tous-risques-chantier'], faq: ['do-obligatoire'],
    seo: { title: 'Assurance dommages-ouvrage (DO) pour professionnels', description: "Dommages-ouvrage : rôle, moment de souscription et profils concernés. Faites étudier votre opération avant l'ouverture du chantier." },
    status: 'published',
  },
  {
    slug: 'constructeur-non-realisateur', code: 'CNR', name: 'Assurance constructeur non réalisateur',
    summary: 'Couvre la responsabilité décennale de celui qui fait construire pour vendre sans réaliser les travaux.',
    what: "L'assurance constructeur non réalisateur couvre la responsabilité décennale de celui qui fait construire pour vendre, sans réaliser lui-même les travaux. [Formulation à valider]",
    who: 'Promoteurs, marchands de biens selon les opérations.', when: "Avant l'ouverture du chantier. [À valider]",
    phases: ['n', 'n', 's', 'c'], professions: ['promoteur-immobilier', 'marchand-de-biens'], related: ['assurance-dommages-ouvrage'], faq: ['cnr-mdb'],
    seo: { title: 'Assurance constructeur non réalisateur (CNR)', description: 'CNR : responsabilité décennale du vendeur qui fait construire. Profils concernés, moment de souscription et étude de votre opération.' },
    status: 'published',
  },
  {
    slug: 'tous-risques-chantier', code: 'TRC', name: 'Assurance tous risques chantier',
    summary: "Couvre certains dommages matériels subis par l'ouvrage pendant les travaux, selon les conditions du contrat.",
    what: "L'assurance tous risques chantier couvre certains dommages matériels subis par l'ouvrage pendant les travaux, selon les conditions du contrat. [Formulation à valider]",
    who: "Maîtres d'ouvrage, promoteurs.", when: 'Pour la durée des travaux. [À valider]',
    phases: ['n', 'n', 'sc', 'n'], professions: ['promoteur-immobilier', 'maitre-ouvrage'], related: ['responsabilite-civile-maitre-ouvrage', 'assurance-dommages-ouvrage'], faq: [],
    seo: { title: 'Assurance tous risques chantier (TRC)', description: 'TRC : protection de l’ouvrage pendant les travaux. Profils concernés, durée et étude de votre chantier.' },
    status: 'published',
  },
  {
    slug: 'responsabilite-civile-maitre-ouvrage', code: 'RCMO', name: "Responsabilité civile maître d'ouvrage",
    summary: "Couvre certains dommages causés à des tiers du fait de l'opération, selon les conditions du contrat.",
    what: "La responsabilité civile du maître d'ouvrage couvre certains dommages causés à des tiers du fait de l'opération, selon les conditions du contrat. [Formulation à valider]",
    who: "Maîtres d'ouvrage.", when: "Pendant l'opération. [À valider]",
    phases: ['n', 'n', 'sc', 'n'], professions: ['maitre-ouvrage', 'promoteur-immobilier'], related: ['tous-risques-chantier'], faq: [],
    seo: { title: "Responsabilité civile maître d'ouvrage (RCMO)", description: "RCMO : dommages aux tiers pendant l'opération. Profils concernés et étude de votre projet." },
    status: 'published',
  },
  {
    slug: 'responsabilite-civile-professionnelle', code: 'RC Pro', name: 'Responsabilité civile professionnelle',
    summary: "Couvre certaines conséquences des dommages causés à des tiers dans le cadre de l'activité.",
    what: "La responsabilité civile professionnelle couvre certaines conséquences des dommages causés à des tiers dans le cadre de l'activité, selon les conditions du contrat. [Formulation à valider]",
    who: 'Marchands de biens, lotisseurs, AMO et autres professionnels.', when: "Pour l'ensemble de l'activité. [À valider]",
    phases: ['sc', 'c', 'c', 'c'], professions: ['marchand-de-biens', 'lotisseur', 'amo'], related: [], faq: [],
    seo: { title: 'RC professionnelle immobilier et construction', description: "RC Pro des professionnels de l'immobilier : marchands de biens, lotisseurs, AMO. Étude de votre activité." },
    status: 'published',
  },
];

export const publishedGuarantees = () => guarantees.filter((g) => g.status === 'published');
export const getGuarantee = (slug: string) => guarantees.find((g) => g.slug === slug);
export const RESERVE = "Lecture indicative, à valider. Aucune garantie n'est automatique : chacune dépend de l'étude du dossier et de l'acceptation par l'assureur ou le garant.";
