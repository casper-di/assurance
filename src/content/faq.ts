import type { FaqItem } from '@lib/types/content';

/** FAQ. `validated: false` = réponse à faire valider : affichée, mais exclue des données structurées. */
export const faq: FaqItem[] = [
  { id: 'garanties-promotion', question: 'Quelles garanties prévoir pour une opération de promotion immobilière ?', answer: "Cela dépend de l'opération : nature des travaux, mode de commercialisation, calendrier. La GFA, la dommages-ouvrage, la CNR, la TRC et la RC maître d'ouvrage sont souvent étudiées ensemble. [Réponse à valider]", validated: false },
  { id: 'do-obligatoire', question: 'La dommages-ouvrage est-elle obligatoire ?', answer: "[Réponse à rédiger et à faire valider : cadre légal, exceptions, conséquences d'une absence de souscription.]", validated: false },
  { id: 'gfa-quand', question: "Qu'est-ce que la GFA et quand faut-il la demander ?", answer: '[Réponse à rédiger et à faire valider.]', validated: false },
  { id: 'cnr-mdb', question: 'Un marchand de biens doit-il souscrire une assurance CNR ?', answer: '[Réponse à rédiger et à faire valider.]', validated: false },
  { id: 'pieces', question: 'Quelles informations faut-il fournir pour une étude ?', answer: '[Liste des pièces à confirmer avec le cabinet : permis, budget, planning, intervenants, mode de commercialisation…]', validated: false },
  { id: 'delai', question: 'Combien de temps faut-il pour obtenir une réponse ?', answer: '[Délai à confirmer. Ne pas publier de délai sans engagement du cabinet.]', validated: false },
  { id: 'operation-lancee', question: 'Pouvez-vous intervenir sur une opération déjà lancée ?', answer: '[Réponse à rédiger et à faire valider.]', validated: false },
  { id: 'zone', question: 'Intervenez-vous partout en France ?', answer: "[Zone d'intervention à confirmer.]", validated: false },
];

export const getFaq = (ids: string[]) => faq.filter((f) => ids.includes(f.id));
