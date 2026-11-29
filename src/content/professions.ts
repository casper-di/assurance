import type { Profession } from '@lib/types/content';
import { assetPath } from '@config/site';

export const professions: Profession[] = [
  {
    slug: 'promoteur-immobilier', name: 'Promoteurs immobiliers', shortName: 'Promoteur immobilier',
    summary: 'GFA, DO, CNR, TRC, RCMO',
    intro: "Les garanties d'une opération de promotion, étudiées ensemble avec un interlocuteur unique : de la GFA à la livraison. [Texte à valider]",
    guarantees: ['garantie-financiere-achevement', 'assurance-dommages-ouvrage', 'constructeur-non-realisateur', 'tous-risques-chantier', 'responsabilite-civile-maitre-ouvrage'],
    image: { src: assetPath('/images/promoteur.jpg'), alt: 'Immeuble résidentiel en construction, grue à tour au premier plan' },
    seo: { title: 'Assurances et garanties pour promoteurs immobiliers', description: 'GFA, dommages-ouvrage, CNR, TRC et RCMO : les garanties d’une opération de promotion étudiées ensemble.' },
    status: 'published',
  },
  {
    slug: 'marchand-de-biens', name: 'Marchands de biens', shortName: 'Marchand de biens',
    summary: 'DO, CNR, RC Pro',
    intro: 'Opérations de rénovation ou de revente : dommages-ouvrage, CNR et responsabilité civile professionnelle selon la nature des travaux. [Texte à valider]',
    guarantees: ['assurance-dommages-ouvrage', 'constructeur-non-realisateur', 'responsabilite-civile-professionnelle'],
    image: { src: assetPath('/images/marchand-de-biens.jpg'), alt: "Immeuble résidentiel récent à façade courbe et cage d'escalier vitrée" },
    seo: { title: 'Assurances pour marchands de biens', description: 'Dommages-ouvrage, CNR et RC professionnelle pour les opérations de marchand de biens.' },
    status: 'published',
  },
  {
    slug: 'maitre-ouvrage', name: "Maîtres d'ouvrage", shortName: "Maître d'ouvrage",
    summary: 'DO, TRC, RCMO',
    intro: 'Construction pour compte propre : les garanties de chantier et de responsabilité à prévoir. [Texte à valider]',
    guarantees: ['assurance-dommages-ouvrage', 'tous-risques-chantier', 'responsabilite-civile-maitre-ouvrage'],
    image: { src: assetPath('/images/maitre-ouvrage.jpg'), alt: 'Immeuble en structure bois et béton en cours de construction dans une rue' },
    seo: { title: "Assurances pour maîtres d'ouvrage", description: "Dommages-ouvrage, tous risques chantier et RC maître d'ouvrage : les garanties d'une construction pour compte propre." },
    status: 'published',
  },
  {
    slug: 'lotisseur', name: 'Lotisseurs', shortName: 'Lotisseur',
    summary: 'RC Pro [à compléter]', intro: '[Texte à rédiger avec le cabinet.]', guarantees: ['responsabilite-civile-professionnelle'],
    image: { src: assetPath('/images/chantier.jpg'), alt: 'Chantier de construction' },
    seo: { title: 'Assurances pour lotisseurs', description: '[À rédiger]' }, status: 'draft',
  },
  {
    slug: 'amo', name: "Assistants à maîtrise d'ouvrage", shortName: 'AMO',
    summary: 'RC Pro [à compléter]', intro: '[Texte à rédiger avec le cabinet.]', guarantees: ['responsabilite-civile-professionnelle'],
    image: { src: assetPath('/images/chantier.jpg'), alt: 'Chantier de construction' },
    seo: { title: "Assurances pour AMO", description: '[À rédiger]' }, status: 'draft',
  },
];

export const publishedProfessions = () => professions.filter((p) => p.status === 'published');
export const getProfession = (slug: string) => professions.find((p) => p.slug === slug);
