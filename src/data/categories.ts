import type { Lang } from '../i18n';
import { VIDEOS_EN_LIGNE } from './medias';

// Every section of the site, and the sections each one leads to next.
export const CATEGORIES = {
  equipe: {
    nom: { fr: 'L’équipe', en: 'The team' },
    phrase: { fr: 'Celles qui vous accueillent et vous accompagnent autour du Dr Fournier.', en: 'The people who welcome you and look after you alongside Dr Fournier.' },
    liees: ['parcours', 'pratiques', 'contact'],
  },
  parcours: {
    nom: { fr: 'Parcours', en: 'Background' },
    phrase: { fr: 'Diplômé à Clermont-Ferrand, chirurgie, implantologie, enseignement.', en: 'Graduated in Clermont-Ferrand, surgery, implantology, teaching.' },
    liees: ['articles', 'medias', 'confreres'],
  },
  pratiques: {
    nom: { fr: 'Nos actes', en: 'Our treatments' },
    phrase: { fr: 'Implants, os, gencive, dents de sagesse, anesthésie générale.', en: 'Implants, bone, gums, wisdom teeth, general anaesthesia.' },
    liees: ['parcours', 'medias', 'articles'],
  },
  medias: {
    nom: { fr: 'Vidéos', en: 'Videos' },
    phrase: { fr: 'Voir une procédure, la préparation, les événements.', en: 'See a procedure, the preparation, the events.' },
    liees: ['pratiques', 'articles', 'evenements'],
  },
  articles: {
    nom: { fr: 'Articles et presse', en: 'Articles and press' },
    phrase: { fr: 'Comprendre, lire, écouter ce qui a été dit.', en: 'Understand, read, listen to what has been said.' },
    liees: ['pratiques', 'medias', 'parcours'],
  },
  evenements: {
    nom: { fr: 'Événements', en: 'Events' },
    phrase: { fr: 'Formations et rencontres pour les praticiens.', en: 'Courses and meetings for practitioners.' },
    liees: ['confreres', 'medias', 'parcours'],
  },
  confreres: {
    nom: { fr: 'Praticiens', en: 'Colleagues' },
    phrase: { fr: 'Adresser un patient : les situations, comment nous joindre.', en: 'Refer a patient: the cases we take, how to reach us.' },
    liees: ['pratiques', 'evenements', 'parcours'],
  },
  contact: {
    nom: { fr: 'Contact', en: 'Contact' },
    phrase: { fr: 'Le téléphone, les cabinets et la clinique.', en: 'The phone, the practices and the clinic.' },
    liees: ['parcours', 'pratiques', 'confreres'],
  },
} as const;

export type Categorie = keyof typeof CATEGORIES;
// A section that has nothing to show yet stays out of the menu, the tiles, the sitemap and llms.txt
// Articles and press: off until they are complete (launch without them). true puts them back everywhere.
export const ARTICLES_EN_LIGNE = false;
// The team: off until the portraits are in (the page is kept, not built; true puts it back everywhere)
export const EQUIPE_EN_LIGNE = false;
export const ACTIVE = (c: Categorie) => (c !== 'medias' || VIDEOS_EN_LIGNE.length > 0) && (c !== 'articles' || ARTICLES_EN_LIGNE) && (c !== 'equipe' || EQUIPE_EN_LIGNE);
export const NAV: Categorie[] = (['equipe', 'parcours', 'pratiques', 'medias', 'articles', 'evenements', 'confreres', 'contact'] as Categorie[]).filter(ACTIVE);
export const nomCat = (c: Categorie, lang: Lang) => CATEGORIES[c].nom[lang];
