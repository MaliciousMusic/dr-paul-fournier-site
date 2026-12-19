// Newest first. Sources: Eugenol event pages listing Dr Fournier as speaker (checked 2026-12-17); Paul's own documents
// (SFCO 2026 attestation, ITI invoice, Instagram posters, calendar) sent 2026-12-19. "aConfirmer": true hides an entry at launch.
// An entry dated after the build date is listed under "À venir".
export const EVENEMENTS = [
  {
    // Paul's calendar says "Formation pour les nuls?", 9 to 13 June 2027: title and dates to confirm.
    date: '2027-06-09',
    titre: { fr: 'La chirurgie orale pour les nuls', en: 'Oral surgery for beginners (La chirurgie orale pour les nuls)' },
    lieu: 'Clermont-Ferrand',
    organisateur: 'École de chirurgie orale Ambroise Paré',
    role: { fr: 'Formation', en: 'Course' },
    jours: 1,
    aConfirmer: true,
  },
  {
    // Instagram poster: "03 décembre, 19 h 30", no year given; 2026 assumed (thesis defended in October, under Paul's supervision).
    date: '2026-12-03',
    titre: { fr: 'Implants sous-périostés : réhabilitation des atrophies maxillaires sévères', en: 'Subperiosteal implants: rehabilitation of severe maxillary atrophy' },
    lieu: 'Clermont-Ferrand',
    organisateur: 'Cabinet de Jaude, 8 rue Maréchal Foch',
    role: { fr: 'Soirée avec le Dr Cimper : données scientifiques, retour d’expérience clinique et présentation de sa thèse, soutenue en octobre sous la direction du Dr Fournier', en: 'Evening with Dr Cimper: scientific data, clinical experience and the presentation of Dr Cimper’s thesis, defended in October under Dr Fournier’s supervision' },
    jours: 1,
    aConfirmer: false,
  },
  {
    date: '2026-06-24',
    titre: { fr: 'Intervention à l’ITI', en: 'Talk at the ITI' },
    lieu: 'Annecy',
    organisateur: 'ITI, International Team for Implantology',
    role: { fr: 'Conférencier', en: 'Speaker' },
    jours: 1,
    aConfirmer: false,
  },
  {
    date: '2026-06-18',
    titre: { fr: 'Implants sous-périostés personnalisés dans les atrophies maxillo-mandibulaires sévères', en: 'Custom subperiosteal implants in severe maxillomandibular atrophy' },
    lieu: 'Brest',
    organisateur: '73e congrès de la Société française de chirurgie orale (SFCO 2026), Le Quartz',
    role: { fr: 'Communication orale, session « IA et médecine orale » : comparaison de deux systèmes modernes, All-on-Frame (Trimedy) et HUG Implant (Biotech Dental), à propos de deux cas cliniques', en: 'Oral presentation, “AI and oral medicine” session: comparing two modern systems, All-on-Frame (Trimedy) and HUG Implant (Biotech Dental), through two clinical cases' },
    jours: 1,
    aConfirmer: false,
  },
  {
    date: '2025-10-09',
    titre: { fr: 'Soirée amicale de rentrée', en: 'Back-to-school get-together (Soirée amicale de rentrée)' },
    lieu: 'Clermont-Ferrand',
    organisateur: 'Cabinet de Jaude, 8 rue Maréchal Foch',
    role: { fr: 'Soirée entre confrères, sur invitation du Dr Fournier', en: 'Evening for fellow practitioners, hosted by Dr Fournier' },
    jours: 1,
    aConfirmer: false,
  },
  {
    date: '2025-12-11',
    titre: { fr: 'Greffes osseuses & Régénérations 3D', en: 'Bone grafts & 3D regeneration (Greffes osseuses & Régénérations 3D)' },
    lieu: 'Clermont-Ferrand',
    organisateur: 'Domimplant Formation',
    role: { fr: 'Formation de deux jours, en petit groupe', en: 'Two-day course, small group' },
    jours: 2,
    aConfirmer: false,
  },
  {
    date: '2024-03-28',
    titre: { fr: 'La chirurgie orale pour les nuls', en: 'Oral surgery for beginners (La chirurgie orale pour les nuls)' },
    lieu: 'Clermont-Ferrand',
    organisateur: 'École de chirurgie orale Ambroise Paré',
    role: { fr: 'Formation de deux jours, en petit groupe', en: 'Two-day course, small group' },
    jours: 2,
    aConfirmer: false,
  },
  {
    date: '2023-10-12',
    titre: { fr: 'La chirurgie orale pour les nuls', en: 'Oral surgery for beginners (La chirurgie orale pour les nuls)' },
    lieu: 'Clermont-Ferrand',
    organisateur: 'École de chirurgie orale Ambroise Paré',
    role: { fr: 'Formation', en: 'Course' },
    jours: 1,
    aConfirmer: false,
  },
];
