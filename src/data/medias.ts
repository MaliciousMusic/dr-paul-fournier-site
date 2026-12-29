// src empty = slot waiting for an edited video. Rule: no recognisable patient, face blurred, no patient name or identifying x-ray.
// The first one plays on the landing. date = publication date, required for Google to show the video.
// Until Paul's own film exists, the landing plays BROLL below: equipment only, nobody on screen.

export const VIDEOS = [
  { id: 'presentation', titre: { fr: 'Je présente ma pratique', en: 'I introduce my practice' }, src: '', poster: '', date: '' },
  { id: 'procedure', titre: { fr: 'Une procédure, étape par étape', en: 'A procedure, step by step' }, src: '', poster: '', date: '' },
  { id: 'impression-3d', titre: { fr: 'L’impression 3D au service de la préparation', en: '3D printing in preparation' }, src: '', poster: '', date: '' },
  { id: 'evenement', titre: { fr: 'En images : formations et événements', en: 'In pictures: courses and events' }, src: '', poster: '', date: '' },
];

// The Vidéos section exists only once a film is online: until then it is out of the menu, the sitemap and llms.txt.
export const VIDEOS_EN_LIGNE = VIDEOS.filter((v) => v.src);

// Stand-in for the landing until Paul's film exists: 8 Pexels clips of dental equipment (no person, no hands), cut into one
// 32 s grey loop. Pexels licence: free for commercial use, no credit required (pexels.com/license). Not a VideoObject, not in
// the Vidéos section or the sitemap. Clips: 4488839, 6630947, 5356834, 6528788, 6763252, 5356831, 4488800, 14934108.
export const BROLL = { titre: { fr: 'Matériel de chirurgie dentaire', en: 'Dental surgery equipment' }, src: 'video/broll-materiel.mp4', poster: 'video/broll-materiel.webp', posterPetit: 'video/broll-materiel-640.webp', son: false };

// Landing still while Paul's film is being made (replaces the b-roll above, which stays on disk unused): Paul's own photo of
// the operating room, sent 2026-12-19, in grey. Faces under masks; the second person must agree before launch.
// Cropped on Paul and the assistant, most of the instrument tray cut off (box 130,50 to 1330,850 of bloc-operatoire.webp, kept as the source).
export const PHOTO_ACCUEIL = { src: 'photos/bloc-operatoire-cadre.webp', petit: 'photos/bloc-operatoire-cadre-800.webp', largeur: 1200, hauteur: 800 };
