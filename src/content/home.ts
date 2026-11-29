import { assetPath } from '@config/site';

/** Textes éditables de la page d'accueil. */
export const home = {
  hero: {
    intro: 'GFA, dommages-ouvrage, CNR, assurances chantier et RC Pro, étudiées ensemble pour une même opération.',
    titleStrong: 'Assurance construction et garanties financières',
    titleLight: 'pour vos opérations immobilières.',
    cta: 'Demander un devis',
    callLabel: 'Appeler le cabinet',
    professionsLabel: 'Vous êtes',
    image: { src: assetPath('/images/hero.jpg'), alt: "Vue aérienne d'un îlot de logements en construction entre des immeubles anciens, sous deux grues à tour", credit: "Image d'illustration" },
  },
  stats: [
    { value: '[XX]', unit: ' ans', label: "d'expérience en assurance construction [à valider]" },
    { value: '[XXX]', unit: '+', label: 'opérations accompagnées [à valider]' },
    { value: '[4,9]', unit: '/5', label: '[XX] avis Google [à vérifier]', stars: true },
    { value: 'ORIAS', label: 'n° [à compléter] · [statut à valider]' },
  ],
  guarantees: {
    eyebrow: 'Les garanties',
    title: '6 garanties, 4 étapes.',
    intro: "À chaque étape de l'opération : ce qu'il faut souscrire, et ce qui vous couvre déjà. Cliquez sur une garantie pour lire sa fiche.",
    toSubscribe: 'À souscrire', covered: 'Vous êtes couvert par', nothingNew: 'Rien de nouveau',
    unsure: 'Je ne sais pas quelle garantie choisir',
  },
  firm: {
    eyebrow: 'Le cabinet',
    title: 'Un cabinet dédié aux opérations immobilières.',
    intro: '[Deux phrases de présentation à rédiger avec le cabinet : origine, spécialité, façon de travailler.]',
    contactName: '[Prénom Nom]', contactRole: 'Votre interlocuteur · [fonction]',
    partnersLabel: 'Assureurs et garants partenaires [à valider]',
    partners: [] as { name: string; logo: string }[], // logos uniquement avec accord écrit
    image: { src: assetPath('/images/marchand-de-biens.jpg'), alt: 'Immeuble résidentiel récent à façade courbe' },
  },
  professions: { eyebrow: 'Votre métier', title: 'Des garanties étudiées selon votre activité.' },
  process: {
    eyebrow: 'Méthode',
    title: 'Trois étapes, un seul interlocuteur.',
    intro: 'Chaque étape vous rapproche de la proposition. La première commence ici.',
    steps: [
      { title: 'Vous présentez votre opération', text: 'Par téléphone ou avec le formulaire : nature du projet, calendrier, garanties envisagées.' },
      { title: 'Le cabinet étudie votre dossier', text: 'Analyse des besoins et des pièces, puis consultation des assureurs ou garants partenaires. [Modalités à valider]' },
      { title: 'Vous recevez une proposition', text: 'Les options possibles et leurs conditions vous sont présentées. Vous décidez. [Délai à confirmer]' },
    ],
    cta: 'Commencer',
  },
  testimonial: { quote: "[Avis client réel à intégrer, publié avec l'accord écrit de son auteur. Aucun avis inventé.]", author: '[Prénom N.]', role: '[fonction, société] · avis Google [à vérifier]' },
  lead: {
    eyebrow: "Demande d'étude",
    title: 'Parlons de votre opération.',
    intro: 'Présentez votre projet en quelques lignes. Le cabinet vous rappelle pour préciser la demande. [Délai de rappel à confirmer]',
    notes: ['Une demande peut porter sur plusieurs garanties.', 'Une étude ne vaut pas engagement de souscription.'],
    callLabel: 'Vous préférez appeler',
  },
  faq: { eyebrow: 'Questions fréquentes', title: 'Vos questions.' },
};
