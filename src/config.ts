// Everything about the practice lives here. An empty value leaves a blank on the page.

// Draft: keeps the site out of search engines and shows the placeholder photo. Set PUBLIC_LIVE=1 at launch only.
export const DRAFT = import.meta.env.PUBLIC_LIVE !== '1';

// Third-party testimonials are excluded by the dental code (R.4127-215-1). The section stays off until the Order or a lawyer has answered.
export const SHOW_PEER_WORDS = false;

export const PRATICIEN = {
  nom: 'Dr Paul Fournier',
  titre: { fr: 'Chirurgien-dentiste', en: 'Dental surgeon' },
  // Wording required by the Order for a practitioner without the oral surgery qualification. To replace if Paul holds it.
  orientation: {
    fr: 'Pratique orientée vers l’odontologie chirurgicale',
    en: 'Practice focused on surgical dentistry',
  },
  ville: 'Clermont-Ferrand',
  rpps: '10100423093', // Santé.fr, checked 2026-12-17
  ordre: { fr: 'Ordre national des chirurgiens-dentistes', en: 'French National Order of Dental Surgeons' },
  telephone: '', // one line for both practices, e.g. '04 73 00 00 00'. Empty: the header call goes to the contact page, which has a number per practice
  email: 'docteur.paul.fournier@gmail.com', // given by Paul 2026-12-18, for patients and colleagues
  // legal form and registration numbers for the legal notice: INSEE / RNE, checked 2026-12-17
  statut: 'Entrepreneur individuel, SIREN 752 893 107',
  siret: '752 893 107 00066', // registered office, Jaude
  diplome: { fr: 'Diplôme d’État de docteur en chirurgie dentaire, Université Clermont-Ferrand 1, 2012', en: 'State doctorate in dental surgery, Université Clermont-Ferrand 1, 2012' },
  // Fees wording, from Paul's document of 2026-12-21: shown on the Contact page and in the legal notice.
  honoraires: {
    fr: 'Je suis conventionné. Les actes pris en charge par l’Assurance maladie sont facturés au tarif conventionnel. Les actes non remboursés (implants, greffes osseuses, réhabilitations complètes) sont à honoraires libres : il n’y a pas de grille unique, et chaque traitement fait l’objet d’un devis détaillé, remis avant toute décision. Les bénéficiaires de la Complémentaire santé solidaire sont les bienvenus : les soins et prothèses compris dans leur panier de soins sont pris en charge sans reste à charge. Règlement par carte bancaire ou chèque.',
    en: 'I am contracted with the French national health insurance (conventionné). Treatments covered by the Assurance maladie are charged at the official rate. Treatments that are not reimbursed (implants, bone grafts, full-arch rehabilitation) are charged at my own fees: there is no single price list, and every treatment comes with a detailed written quote before any decision. Patients covered by the Complémentaire santé solidaire are welcome: treatments and prostheses included in their coverage are provided at no extra cost. Payment by card or cheque.',
  },
  assurance: '', // professional liability insurer and the area it covers: to ask Paul
  // Fees of the main procedures (or ranges). REQUIRED ON THE SITE by the arrêté of 30 May 2018 (DGCCRF): to ask Paul before going live.
  // e.g. { acte: { fr: 'Pose d’un implant', en: 'Implant placement' }, prix: { fr: 'de 900 à 1 200 €', en: '€900 to €1,200' } }
  tarifs: [] as { acte: { fr: string; en: string }; prix: { fr: string; en: string } }[],
  secteur: { fr: 'Conventionné', en: 'Contracted with French national health insurance' },
};

// Opening hours, one entry per day: null = not given yet (shown as a dash), [] = closed, else the ranges in 24 h time.
// e.g. lundi: [['09:00', '12:00'], ['14:00', '19:00']]. They also feed the hours Google shows in its box.
export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export type Horaires = Record<(typeof JOURS)[number], [string, string][] | null>;
const aDonner = (): Horaires => ({ lundi: null, mardi: null, mercredi: null, jeudi: null, vendredi: null, samedi: null, dimanche: null });

// Addresses and phones: Santé.fr (official, checked 2026-12-17), to be confirmed by Paul. Clinic: Elsan's own page lists him at Pôle Santé République.
export const LIEUX = [
  {
    id: 'jaude',
    geo: { lat: 45.776305, lng: 3.080894 }, // Base Adresse Nationale (api-adresse.data.gouv.fr), 2026-12-17
    nom: { fr: 'Cabinet de Jaude', en: 'Jaude practice' },
    alias: ['Cabinet dentaire de Jaude', 'Dentiste Jaude Clermont-Ferrand'], // how patients name it
    adresse: '8 rue Maréchal Foch',
    cp: '63000',
    ville: 'Clermont-Ferrand',
    horaires: aDonner(),
    telephone: '04 73 75 80 58',
    usage: { fr: 'Consultations et chirurgie', en: 'Consultations and surgery' },
    acces: { fr: 'À proximité de la place de Jaude. Tram A, arrêt Jaude. Parking souterrain Centre Jaude (rue d’Allagnat), avec places réservées aux personnes handicapées.', en: 'Near Place de Jaude. Tram A, Jaude stop. Centre Jaude underground car park (rue d’Allagnat), with disabled parking spaces.' },
    accessibilite: { fr: 'Deuxième étage avec ascenseur, accessible en fauteuil.', en: 'Second floor with lift, wheelchair accessible.' },
  },
  {
    id: 'brioude',
    geo: { lat: 45.288102, lng: 3.388442 }, // Base Adresse Nationale (api-adresse.data.gouv.fr), 2026-12-17
    nom: { fr: 'Cabinet de Brioude', en: 'Brioude practice' },
    adresse: '40 avenue Léon Blum',
    cp: '43100',
    ville: 'Brioude',
    horaires: aDonner(),
    telephone: '04 71 50 25 20',
    usage: { fr: 'Consultations et chirurgie', en: 'Consultations and surgery' },
    acces: { fr: 'Parking sur place, avec places adaptées et réservées.', en: 'On-site parking, including disabled spaces.' },
    accessibilite: { fr: 'Entrée de plain-pied, accessible en fauteuil ; toilettes adaptées.', en: 'Step-free entrance, wheelchair accessible; accessible toilets.' },
  },
  {
    id: 'clinique',
    geo: { lat: 45.787332, lng: 3.105142 }, // Base Adresse Nationale (api-adresse.data.gouv.fr), 2026-12-17
    nom: { fr: 'Pôle Santé République', en: 'Pôle Santé République clinic' },
    adresse: '105 avenue de la République',
    cp: '63100',
    ville: 'Clermont-Ferrand',
    horaires: aDonner(),
    telephone: '04 73 75 80 58', // same line as the Jaude practice
    usage: { fr: 'Interventions sous anesthésie générale', en: 'Procedures under general anaesthesia' },
    acces: { fr: 'Parking de l’établissement. Tram A, arrêt Stade Marcel-Michelin, en face de l’établissement.', en: 'On-site car park. Tram A, Stade Marcel-Michelin stop, opposite the building.' },
    accessibilite: { fr: '', en: '' },
  },
];
export const adresseComplete = (l: (typeof LIEUX)[number]) => (l.adresse ? `${l.adresse}, ${l.cp} ${l.ville}` : '');
// IndexNow key (Bing, Yandex, Seznam, Naver): public by design, its file is public/ebd7532d96101f7c0fa7c89c77559022.txt. tools/deploy-ovh.sh pings it after each deploy.
export const INDEXNOW_KEY = 'ebd7532d96101f7c0fa7c89c77559022';
export const telIntl = (t: string) => `+33${t.replace(/\s/g, '').slice(1)}`;

// Directory and network profiles, for search engines and AI only: never shown as links on the pages.
export const SAME_AS: string[] = [
  'https://www.sante.fr/chirurgie-dentaire/clermont-ferrand/dr-fournier-paul-0',
  'https://www.elsan.care/fr/praticien/chirurgien-dentiste/fournier-paul',
  'https://www.idref.fr/165789719',
  'https://www.eugenol.com/profils/dr-paul-fournier-3500',
];

// The team around Paul, shown on the home page. Empty role or photo: left blank until Paul gives them.
// photo: a file in public/, e.g. 'equipe/elodie-galtier.webp' (portrait, 4:5)
export const EQUIPE = [
  { id: 'elodie-galtier', prenom: 'Élodie', nom: 'Galtier', role: { fr: '', en: '' }, photo: '' },
  { id: 'alexandrine', prenom: 'Alexandrine', nom: '', role: { fr: '', en: '' }, photo: '' },
];

// Where the site lives. 'ovh': static files on an OVH web hosting plan, in France (no mailing list form: it needs Cloudflare).
// 'cloudflare': Cloudflare Pages with the D1 mailing list. The legal notice, privacy page and form follow this switch.
export const HEBERGEUR: 'ovh' | 'cloudflare' = (import.meta.env.PUBLIC_HOST as 'ovh' | 'cloudflare') || 'ovh';
export const HEBERGEURS = {
  ovh: { nom: 'OVH SAS', adresse: { fr: '2 rue Kellermann, 59100 Roubaix, France', en: '2 rue Kellermann, 59100 Roubaix, France' }, tel: '+33 9 72 10 10 07', ue: true },
  cloudflare: { nom: 'Cloudflare, Inc.', adresse: { fr: '101 Townsend St, San Francisco, CA 94107, États-Unis', en: '101 Townsend St, San Francisco, CA 94107, USA' }, tel: '+1 650 319 8930', ue: false },
};
