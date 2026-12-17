// src empty = slot waiting for an edited video. Rule: no recognisable patient, face blurred, no patient name or identifying x-ray.
// The first one plays on the landing. date = publication date, required for Google to show the video.
// Until Paul's own film exists, the landing plays an 18 s extract of a free stock video (Pexels licence: commercial use allowed),
// redrawn as a 3D cloud of ink dots (depth estimated per frame), captioned as illustration images. The legal notice credits it.
export const VIDEO_DEMO = {
  titre: { fr: 'Images d’illustration : un praticien et son assistante au fauteuil', en: 'Illustration footage: a practitioner and his assistant at the chair' },
  src: '',
  // drawn live as a dot cloud: left half of this small video = tone, right half = depth (tools/nuage)
  donnees: 'video/nuage-donnees.mp4',
  poster: 'video/nuage.webp',
  posterPetit: 'video/nuage-640.webp', // the same still at 640px, for phones
  son: false,
  credit: {
    fr: 'Vidéo de la page d’accueil : images d’illustration de Pavel Danilyuk, licence Pexels, redessinées en nuage de points 3D. Les personnes filmées ne sont pas liées au Dr Fournier.',
    en: 'Home page video: illustration footage by Pavel Danilyuk, Pexels licence, redrawn as a 3D dot cloud. The people filmed have no link with Dr Fournier.',
  },
  source: 'https://www.pexels.com/video/dentists-working-on-a-patient-6192970/',
};

export const VIDEOS = [
  { id: 'presentation', titre: { fr: 'Le Dr Fournier présente sa pratique', en: 'Dr Fournier introduces his practice' }, src: '', poster: '', date: '' },
  { id: 'procedure', titre: { fr: 'Une procédure, étape par étape', en: 'A procedure, step by step' }, src: '', poster: '', date: '' },
  { id: 'impression-3d', titre: { fr: 'L’impression 3D au service de la préparation', en: '3D printing in preparation' }, src: '', poster: '', date: '' },
  { id: 'evenement', titre: { fr: 'En images : formations et événements', en: 'In pictures: courses and events' }, src: '', poster: '', date: '' },
];

// The Vidéos section exists only once a film is online: until then it is out of the menu, the sitemap and llms.txt.
export const VIDEOS_EN_LIGNE = VIDEOS.filter((v) => v.src);
