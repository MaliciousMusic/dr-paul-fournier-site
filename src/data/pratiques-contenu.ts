// Body of each practice page: who it is for, how it goes, the questions patients ask.
// General information written from current practice (HAS, French dental faculties), to be reread by Paul.
// Dental code (R.4127-215): informative only. No promise of result, no comparison, no price, no brand.
type T = Record<'fr' | 'en', string>;
export type Contenu = { pourQui: T; etapes: T[]; faq: { q: T; r: T }[] };

export const CONTENU: Record<string, Contenu> = {
  implants: {
    pourQui: {
      fr: 'Pour remplacer une dent, plusieurs dents ou toutes les dents d’une mâchoire, quand l’état général et l’os le permettent. L’implant évite de tailler les dents voisines et peut stabiliser un appareil qui bouge.',
      en: 'To replace one tooth, several teeth or all the teeth of a jaw, when general health and the bone allow it. An implant avoids grinding down the neighbouring teeth and can steady a denture that moves.',
    },
    etapes: [
      { fr: 'Consultation : examen, questions sur votre santé, radiographie 3D (cone beam) pour mesurer l’os.', en: 'Consultation: examination, questions about your health, 3D X-ray (cone beam) to measure the bone.' },
      { fr: 'Plan de traitement et devis écrit, remis avant toute décision.', en: 'Treatment plan and written quote, given to you before any decision.' },
      { fr: 'Pose de l’implant sous anesthésie locale ou générale : une à deux heures d’intervention, en fonction du nombre d’implants.', en: 'Placing the implant under local or general anaesthesia: one to two hours of surgery, depending on the number of implants.' },
      { fr: 'Cicatrisation : l’os se soude à l’implant en deux à six mois selon les cas. Une dent provisoire peut parfois être portée.', en: 'Healing: the bone bonds to the implant in two to six months depending on the case. A temporary tooth can sometimes be worn.' },
      { fr: 'Pose de la dent définitive, puis contrôles réguliers.', en: 'Fitting the final tooth, then regular check-ups.' },
    ],
    faq: [
      { q: { fr: 'La pose d’un implant fait-elle mal ?', en: 'Does placing an implant hurt?' }, r: { fr: 'L’intervention se fait sous anesthésie locale ou générale. Les jours suivants, une gêne et un gonflement sont possibles ; ils se traitent avec les antalgiques prescrits.', en: 'The procedure is done under local or general anaesthesia. In the following days, some discomfort and swelling are possible; they are treated with the prescribed painkillers.' } },
      { q: { fr: 'Combien de temps dure un traitement complet ?', en: 'How long does the whole treatment take?' }, r: { fr: 'Le plus souvent trois à huit mois, du bilan à la dent définitive, davantage si l’os doit d’abord être reconstruit.', en: 'Most often three to eight months, from the assessment to the final tooth, longer if the bone must first be rebuilt.' } },
      { q: { fr: 'Peut-on faire un implant sous anesthésie générale ?', en: 'Can an implant be placed under general anaesthesia?' }, r: { fr: 'Oui, en fonction de votre situation clinique et de votre état de santé général.', en: 'Yes, depending on your clinical situation and your general health.' } },
      { q: { fr: 'Tout le monde peut-il recevoir un implant ?', en: 'Can anyone have an implant?' }, r: { fr: 'Non. Certaines maladies, certains traitements et le tabac augmentent les risques. La consultation sert à le vérifier.', en: 'No. Some illnesses, some treatments and smoking increase the risks. The consultation is there to check this.' } },
      { q: { fr: 'Un implant est-il remboursé ?', en: 'Is an implant reimbursed?' }, r: { fr: 'L’Assurance maladie ne rembourse pas l’implant lui-même, mais une partie de la couronne. Certaines mutuelles participent. Un devis détaillé vous est remis.', en: 'French national health insurance does not cover the implant itself, only part of the crown. Some top-up insurers contribute. You receive a detailed quote.' } },
      { q: { fr: 'Comment entretenir un implant ?', en: 'How do I look after an implant?' }, r: { fr: 'Comme une dent : brossage, brossettes entre les dents et contrôles réguliers. La gencive autour de l’implant doit rester saine.', en: 'Like a tooth: brushing, interdental brushes and regular check-ups. The gum around the implant must stay healthy.' } },
    ],
  },
  'regeneration-osseuse': {
    pourQui: {
      fr: 'Pour les patients dont l’os est trop fin ou trop bas pour recevoir un implant : après une extraction ancienne, une infection ou une perte de dents prolongée, notamment sous le sinus au maxillaire.',
      en: 'For patients whose bone is too thin or too low for an implant: after an old extraction, an infection or long-standing tooth loss, particularly under the sinus in the upper jaw.',
    },
    etapes: [
      { fr: 'Radiographie 3D pour mesurer le volume d’os disponible.', en: '3D X-ray to measure the bone available.' },
      { fr: 'Choix de la technique : comblement après extraction, greffe d’os, membrane, élévation du sinus.', en: 'Choosing the technique: filling the socket after an extraction, bone graft, membrane, sinus lift.' },
      { fr: 'Intervention sous anesthésie locale, ou générale à la clinique selon l’étendue.', en: 'Procedure under local anaesthesia, or general anaesthesia at the clinic depending on its extent.' },
      { fr: 'Cicatrisation de quatre à neuf mois, avec des contrôles.', en: 'Healing over four to nine months, with check-ups.' },
      { fr: 'Pose des implants dans l’os reconstruit, parfois en même temps que la greffe.', en: 'Placing the implants in the rebuilt bone, sometimes at the same time as the graft.' },
    ],
    faq: [
      { q: { fr: 'D’où vient l’os utilisé ?', en: 'Where does the bone come from?' }, r: { fr: 'Il peut être prélevé chez vous, dans la bouche, ou provenir d’un substitut d’origine animale ou synthétique. Le choix dépend du volume à reconstruire.', en: 'It can be taken from you, in the mouth, or come from a substitute of animal or synthetic origin. The choice depends on the volume to rebuild.' } },
      { q: { fr: 'Qu’est-ce qu’un sinus lift ?', en: 'What is a sinus lift?' }, r: { fr: 'Une intervention qui soulève la membrane du sinus pour placer de l’os dessous, à l’arrière de la mâchoire du haut, là où l’os manque souvent.', en: 'A procedure that lifts the sinus membrane to place bone under it, at the back of the upper jaw, where bone is often lacking.' } },
      { q: { fr: 'Est-ce douloureux ?', en: 'Is it painful?' }, r: { fr: 'Sous anesthésie locale, l’intervention est en général peu douloureuse. Un gonflement de quelques jours est fréquent et se traite.', en: 'Under local anaesthesia, the procedure is usually not very painful. Swelling for a few days is common and is treated.' } },
      { q: { fr: 'Peut-on toujours reconstruire l’os ?', en: 'Can bone always be rebuilt?' }, r: { fr: 'Pas toujours. Selon la situation, d’autres solutions existent : implants courts, implants inclinés, implants sous-périostés sur mesure, prothèse sans implant.', en: 'Not always. Depending on the situation, other options exist: short implants, tilted implants, custom subperiosteal implants, a prosthesis without implants.' } },
    ],
  },
  'implants-sous-perioste': {
    pourQui: {
      fr: 'Quand il n’y a plus assez d’os pour poser des implants classiques et que les greffes ne sont pas possibles. L’implant sous-périosté ne s’enfonce pas dans l’os : il se pose dessus, sous la gencive.',
      en: 'When there is not enough bone left for standard implants and grafts are not possible. A subperiosteal implant does not go into the bone: it rests on it, under the gum.',
    },
    etapes: [
      { fr: 'Bilan : examen et scanner 3D de la mâchoire.', en: 'Assessment: examination and 3D scan of the jaw.' },
      { fr: 'Conception sur mesure : l’implant est dessiné à partir de votre scanner et fabriqué spécifiquement pour vous.', en: 'Custom design: the implant is drawn from your scan and made specifically for you.' },
      { fr: 'Intervention sous anesthésie générale, à la clinique : l’implant est posé sur l’os, sous la gencive.', en: 'Procedure under general anaesthesia, at the clinic: the implant is placed on the bone, under the gum.' },
      { fr: 'Des dents fixes peuvent être posées le jour même.', en: 'Fixed teeth can be fitted on the same day.' },
      { fr: 'Contrôles réguliers.', en: 'Regular check-ups.' },
    ],
    faq: [
      { q: { fr: 'Qu’est-ce qu’un implant sous-périosté ?', en: 'What is a subperiosteal implant?' }, r: { fr: 'Un implant sur mesure, fabriqué spécifiquement pour le patient à partir de son scanner, qui se pose sur l’os, sous la gencive, quand l’os manque pour des implants classiques.', en: 'A custom implant, made specifically for the patient from their scan, which rests on the bone, under the gum, when there is not enough bone for standard implants.' } },
      { q: { fr: 'Repart-on avec des dents le jour même ?', en: 'Do I leave with teeth on the same day?' }, r: { fr: 'Oui, des dents fixes peuvent être posées le jour même.', en: 'Yes, fixed teeth can be fitted on the same day.' } },
      { q: { fr: 'Pourquoi sous anesthésie générale ?', en: 'Why under general anaesthesia?' }, r: { fr: 'La prise en charge se fait dans un contexte différent de la pose d’implants classiques : elle a lieu à la clinique, sous anesthésie générale, après une consultation avec l’anesthésiste.', en: 'The treatment takes place in a different setting from standard implants: at the clinic, under general anaesthesia, after a consultation with the anaesthetist.' } },
    ],
  },
  'reconstruction-complete': {
    pourQui: {
      fr: 'Pour les personnes qui ont perdu toutes leurs dents, ou dont les dents restantes ne peuvent pas être conservées, et qui souhaitent une prothèse fixe ou stabilisée sur implants.',
      en: 'For people who have lost all their teeth, or whose remaining teeth cannot be kept, and who want a fixed or implant-stabilised prosthesis.',
    },
    etapes: [
      { fr: 'Bilan complet : examen, radiographie 3D, empreintes numériques, photos.', en: 'Full assessment: examination, 3D X-ray, digital impressions, photos.' },
      { fr: 'Étude du projet en 3D et guide chirurgical imprimé si besoin.', en: 'Planning the project in 3D, with a printed surgical guide if needed.' },
      { fr: 'Extractions éventuelles et pose de quatre à six implants par mâchoire, souvent à la clinique.', en: 'Any extractions and placing four to six implants per jaw, often at the clinic.' },
      { fr: 'Selon l’os, une prothèse provisoire fixe peut être posée dans les jours qui suivent.', en: 'Depending on the bone, a fixed temporary prosthesis can be fitted within days.' },
      { fr: 'Prothèse définitive après cicatrisation, puis suivi une à deux fois par an.', en: 'Final prosthesis after healing, then follow-up once or twice a year.' },
    ],
    faq: [
      { q: { fr: 'Repart-on avec des dents le jour même ?', en: 'Do I leave with teeth on the same day?' }, r: { fr: 'C’est parfois possible quand l’os est suffisamment solide (mise en charge immédiate). Sinon, une prothèse amovible provisoire est portée pendant la cicatrisation.', en: 'It is sometimes possible when the bone is strong enough (immediate loading). Otherwise, a removable temporary prosthesis is worn during healing.' } },
      { q: { fr: 'Fixe ou amovible ?', en: 'Fixed or removable?' }, r: { fr: 'Une prothèse fixe est vissée sur les implants ; une prothèse amovible se clipse dessus et s’enlève pour le nettoyage. Le choix dépend de l’os, de l’hygiène et de vos souhaits.', en: 'A fixed prosthesis is screwed onto the implants; a removable one clips onto them and comes out for cleaning. The choice depends on the bone, hygiene and your wishes.' } },
      { q: { fr: 'Combien d’implants faut-il ?', en: 'How many implants are needed?' }, r: { fr: 'En général quatre à six par mâchoire pour une prothèse fixe, deux à quatre pour stabiliser un dentier.', en: 'Usually four to six per jaw for a fixed prosthesis, two to four to steady a denture.' } },
      { q: { fr: 'Peut-on être endormi ?', en: 'Can I be put to sleep?' }, r: { fr: 'Oui, l’intervention peut se faire sous anesthésie générale à la clinique, après une consultation avec l’anesthésiste.', en: 'Yes, the procedure can be done under general anaesthesia at the clinic, after a consultation with the anaesthetist.' } },
    ],
  },
  'dents-de-sagesse': {
    pourQui: {
      fr: 'Pour les dents de sagesse qui causent des douleurs, des infections, une carie de la dent voisine, un kyste, ou qui gênent un traitement d’orthodontie. Une dent sans problème n’est pas retirée systématiquement.',
      en: 'For wisdom teeth that cause pain, infections, decay in the neighbouring tooth, a cyst, or that hinder orthodontic treatment. A tooth with no problem is not removed as a matter of course.',
    },
    etapes: [
      { fr: 'Consultation et radiographie panoramique, parfois 3D pour situer le nerf.', en: 'Consultation and panoramic X-ray, sometimes 3D to locate the nerve.' },
      { fr: 'Extraction sous anesthésie locale au cabinet, sous sédation, ou sous anesthésie générale à la clinique.', en: 'Extraction under local anaesthesia at the practice, under sedation, or under general anaesthesia at the clinic.' },
      { fr: 'Points de suture résorbables et ordonnance remise le jour même.', en: 'Dissolving stitches and prescription given on the day.' },
      { fr: 'Quelques jours de repos, alimentation tiède et molle.', en: 'A few days of rest, lukewarm and soft food.' },
    ],
    faq: [
      { q: { fr: 'Faut-il toujours enlever les dents de sagesse ?', en: 'Must wisdom teeth always come out?' }, r: { fr: 'Non. On les retire quand elles posent un problème ou risquent d’en poser. Une dent bien placée et saine peut rester.', en: 'No. They are removed when they cause, or may cause, a problem. A well-placed healthy tooth can stay.' } },
      { q: { fr: 'Combien de temps dure le gonflement ?', en: 'How long does the swelling last?' }, r: { fr: 'Il est maximal vers le deuxième ou troisième jour et diminue en une semaine environ. La glace et les médicaments prescrits le limitent.', en: 'It peaks around the second or third day and goes down in about a week. Ice and the prescribed medicines limit it.' } },
      { q: { fr: 'Faut-il les retirer à titre préventif ?', en: 'Should they be removed just in case?' }, r: { fr: 'Pas systématiquement : la Haute Autorité de santé déconseille de retirer une dent de sagesse saine et sans gêne, sauf risque prévisible évalué à l’examen. Quand le retrait est justifié, il est souvent plus simple chez l’adulte jeune, car la cicatrisation est plus rapide.', en: 'No: the French National Authority for Health advises against removing a healthy wisdom tooth that causes no trouble. When removal is justified, it is often simpler in young adults, as healing is quicker.' } },
      { q: { fr: 'Est-ce remboursé ?', en: 'Is it reimbursed?' }, r: { fr: 'L’extraction et le séjour à la clinique sont pris en charge par l’Assurance maladie. Un devis vous est remis avant l’intervention en cas d’acte complémentaire non pris en charge par l’Assurance maladie ou de dépassement d’honoraires de la part des anesthésistes.', en: 'The extraction and the clinic stay are covered by French national health insurance. You receive a written estimate before the procedure if there is an additional procedure not covered by national health insurance, or extra fees charged by the anaesthetists.' } },
    ],
  },
  'chirurgie-plastique-parodontale': {
    pourQui: {
      fr: 'Pour une gencive qui s’est rétractée et découvre la racine (sensibilité, aspect), une gencive trop fine autour d’une dent ou d’un implant, ou avant un traitement d’orthodontie.',
      en: 'For gum that has receded and exposes the root (sensitivity, appearance), gum that is too thin around a tooth or an implant, or before orthodontic treatment.',
    },
    etapes: [
      { fr: 'Examen de la gencive et recherche de la cause : brossage traumatique, inflammation, position de la dent.', en: 'Examining the gum and finding the cause: harsh brushing, inflammation, position of the tooth.' },
      { fr: 'Traitement de l’inflammation si nécessaire.', en: 'Treating any inflammation first.' },
      { fr: 'Greffe : un fin morceau de gencive est prélevé au palais et placé sur la zone à recouvrir, sous anesthésie locale.', en: 'Graft: a thin piece of gum is taken from the palate and placed over the area, under local anaesthesia.' },
      { fr: 'Cicatrisation de deux à trois semaines, avec une brosse chirurgicale souple.', en: 'Healing over two to three weeks, with a soft surgical toothbrush.' },
    ],
    faq: [
      { q: { fr: 'Pourquoi la gencive se rétracte-t-elle ?', en: 'Why does the gum recede?' }, r: { fr: 'Un brossage trop appuyé, une gencive naturellement fine, une maladie des gencives ou la position d’une dent en sont les causes les plus fréquentes.', en: 'Brushing too hard, naturally thin gum, gum disease or the position of a tooth are the most common causes.' } },
      { q: { fr: 'La racine sera-t-elle entièrement recouverte ?', en: 'Will the root be fully covered?' }, r: { fr: 'Cela dépend de la situation, en particulier de l’os entre les dents. Le résultat attendu est expliqué avant l’intervention.', en: 'It depends on the situation, especially the bone between the teeth. The expected outcome is explained beforehand.' } },
      { q: { fr: 'Le palais fait-il mal après le prélèvement ?', en: 'Does the palate hurt after the graft is taken?' }, r: { fr: 'Une sensibilité de quelques jours est habituelle. Une plaque de protection peut être fournie.', en: 'Some soreness for a few days is usual. A protective plate can be provided.' } },
    ],
  },
  'repositionnement-levre-superieure': {
    pourQui: {
      fr: 'Pour les personnes dont la gencive se voit beaucoup au sourire (sourire gingival) parce que la lèvre supérieure remonte trop haut, une fois les autres causes écartées.',
      en: 'For people whose gum shows a lot when they smile (gummy smile) because the upper lip rises too high, once other causes have been ruled out.',
    },
    etapes: [
      { fr: 'Analyse du sourire : photos, mesures, recherche de la cause (lèvre, gencive, os, dents).', en: 'Smile analysis: photos, measurements, finding the cause (lip, gum, bone, teeth).' },
      { fr: 'Intervention sous anesthésie locale à l’intérieur de la lèvre, où se trouve donc la cicatrice, en moins d’une heure.', en: 'Procedure under local anaesthesia inside the lip, where the scar therefore lies, in under an hour.' },
      { fr: 'Quelques jours de gêne en souriant et en parlant, points retirés vers dix jours.', en: 'A few days of tightness when smiling and talking, stitches removed after about ten days.' },
    ],
    faq: [
      { q: { fr: 'Le résultat est-il définitif ?', en: 'Is the result permanent?' }, r: { fr: 'Il est stable chez beaucoup de patients, mais une récidive partielle est possible. Cela est discuté avant la décision.', en: 'It is stable for many patients, but a partial relapse is possible. This is discussed before deciding.' } },
      { q: { fr: 'Est-ce remboursé ?', en: 'Is it reimbursed?' }, r: { fr: 'Non, l’intervention a un but esthétique et n’est pas prise en charge par l’Assurance maladie. Un devis vous est remis.', en: 'No, the procedure is cosmetic and is not covered by French national health insurance. You receive a quote.' } },
      { q: { fr: 'Y a-t-il d’autres solutions ?', en: 'Are there other options?' }, r: { fr: 'Selon la cause : une chirurgie de la gencive, de l’orthodontie, ou des injections de toxine, dont l’effet est temporaire et qui relèvent d’un autre praticien (médecin).', en: 'Depending on the cause: gum surgery, orthodontics, or toxin injections, whose effect is temporary and which are given by another practitioner (a physician).' } },
    ],
  },
  'anesthesie-generale': {
    pourQui: {
      fr: 'Pour les interventions longues (plusieurs implants, greffes étendues, quatre dents de sagesse) et pour les patients que la peur des soins empêche de se faire soigner au fauteuil.',
      en: 'For long procedures (several implants, extensive grafts, all four wisdom teeth) and for patients whose fear of treatment keeps them from being treated in the chair.',
    },
    etapes: [
      { fr: 'Consultation au cabinet pour définir l’intervention.', en: 'Consultation at the practice to plan the procedure.' },
      { fr: 'Consultation obligatoire avec l’anesthésiste de la clinique, au moins 48 heures avant.', en: 'Required consultation with the clinic’s anaesthetist, at least 48 hours before.' },
      { fr: 'Le jour J : à jeun, arrivée à la clinique, intervention, réveil en salle de surveillance.', en: 'On the day: fasting, arrival at the clinic, procedure, waking up in the recovery room.' },
      { fr: 'Sortie le jour même dans certains cas, sinon après une hospitalisation d’un jour ; toujours accompagné : vous ne pouvez pas conduire.', en: 'Home the same day in some cases, otherwise after a one-day hospital stay; always with someone: you cannot drive.' },
    ],
    faq: [
      { q: { fr: 'L’anesthésie générale est-elle risquée ?', en: 'Is general anaesthesia risky?' }, r: { fr: 'Les risques sont faibles chez une personne en bonne santé et sont évalués par l’anesthésiste lors de la consultation préalable.', en: 'The risks are low in a healthy person and are assessed by the anaesthetist at the prior consultation.' } },
      { q: { fr: 'Existe-t-il une solution intermédiaire ?', en: 'Is there an in-between option?' }, r: { fr: 'Pour certains patients anxieux, une sédation consciente ou un accompagnement adapté au fauteuil peuvent suffire. Parlez-en lors de la consultation.', en: 'For some anxious patients, conscious sedation or extra support in the chair may be enough. Ask about it at the consultation.' } },
      { q: { fr: 'Combien de temps dure l’hospitalisation ?', en: 'How long is the stay?' }, r: { fr: 'Dans certains cas, vous repartez le jour même ; une hospitalisation d’un jour est aussi possible.', en: 'In some cases you go home the same day; a one-day hospital stay is also possible.' } },
      { q: { fr: 'Qui peut être concerné ?', en: 'Who is it for?' }, r: { fr: 'Adultes et adolescents. Pour les personnes en situation de handicap, l’organisation est adaptée avec la famille ou les aidants.', en: 'Adults and teenagers. For people with disabilities, the arrangements are adapted with family or carers.' } },
    ],
  },
  'impression-3d': {
    pourQui: {
      fr: 'Pour les interventions qui demandent de la précision : implants près d’un nerf ou du sinus, reconstructions complètes, greffes. L’impression 3D sert à préparer, pas à remplacer l’examen.',
      en: 'For procedures that require precision: implants near a nerve or the sinus, full reconstructions, grafts. 3D printing is a planning aid, not a substitute for the examination.',
    },
    etapes: [
      { fr: 'Radiographie 3D et empreinte numérique, sans pâte.', en: '3D X-ray and digital impression, with no impression paste.' },
      { fr: 'Planification sur ordinateur de la position de chaque implant.', en: 'Computer planning of each implant’s position.' },
      { fr: 'Impression d’un modèle de la mâchoire et d’un guide chirurgical.', en: 'Printing a model of the jaw and a surgical guide.' },
      { fr: 'Le jour de l’intervention, le guide posé sur les dents oriente le forage.', en: 'On the day, the guide placed on the teeth steers the drilling.' },
    ],
    faq: [
      { q: { fr: 'À quoi sert un guide chirurgical ?', en: 'What is a surgical guide for?' }, r: { fr: 'Il reproduit la position prévue sur l’ordinateur et aide à placer l’implant à l’endroit choisi, parfois sans ouvrir la gencive.', en: 'It reproduces the position planned on the computer and helps place the implant where chosen, sometimes without opening the gum.' } },
      { q: { fr: 'Est-ce plus long ?', en: 'Does it take longer?' }, r: { fr: 'La préparation demande quelques jours de plus, mais l’intervention elle-même est souvent plus courte.', en: 'Planning takes a few more days, but the procedure itself is often shorter.' } },
      { q: { fr: 'Est-ce utile dans tous les cas ?', en: 'Is it useful in every case?' }, r: { fr: 'Non. Pour un implant simple avec beaucoup d’os, il n’est pas toujours nécessaire.', en: 'No. For a simple implant with plenty of bone, it is not always needed.' } },
    ],
  },
};

// At a glance: four facts in boxes at the top of the page, and the length of the whole treatment as a bar chart.
// The top of the total is never below the sum of the longest phases, and the FAQ gives the same range (Paul, 2026-12-21).
// Typical values from current practice, ranges on purpose: each case is different (the page says so).
type Fait = { l: T; v: T };
type Phase = { n: T; d?: number }; // d: length in the unit of the chart; none for an assessment (too variable to state)
export const APERCU: Record<string, { faits: Fait[]; duree?: { unite: T; total: T; exemple?: T; phases: Phase[] } }> = {
  implants: {
    faits: [
      { l: { fr: 'Anesthésie', en: 'Anaesthesia' }, v: { fr: 'Locale ou générale', en: 'Local or general' } },
      { l: { fr: 'Intervention', en: 'Procedure' }, v: { fr: '1 à 2 h selon le nombre d’implants', en: '1 to 2 h depending on the number of implants' } },
      { l: { fr: 'Cicatrisation', en: 'Healing' }, v: { fr: '2 à 6 mois', en: '2 to 6 months' } },
    ],
    duree: { unite: { fr: 'semaines', en: 'weeks' }, total: { fr: '3 à 8 mois', en: '3 to 8 months' }, exemple: { fr: 'Exemple d’un cas courant.', en: 'Example of a typical case.' }, phases: [
      { n: { fr: 'Bilan', en: 'Assessment' } }, { n: { fr: 'Pose et contrôle', en: 'Placement and check' }, d: 2 },
      { n: { fr: 'Cicatrisation', en: 'Healing' }, d: 12 }, { n: { fr: 'Dent définitive', en: 'Final tooth' }, d: 3 },
    ] },
  },
  'regeneration-osseuse': {
    faits: [
      { l: { fr: 'Anesthésie', en: 'Anaesthesia' }, v: { fr: 'Locale ou générale', en: 'Local or general' } },
      { l: { fr: 'Intervention', en: 'Procedure' }, v: { fr: '1 à 2 h', en: '1 to 2 h' } },
      { l: { fr: 'Cicatrisation', en: 'Healing' }, v: { fr: '4 à 9 mois', en: '4 to 9 months' } },
    ],
    duree: { unite: { fr: 'semaines', en: 'weeks' }, total: { fr: '6 à 13 mois avec les implants', en: '6 to 13 months with the implants' }, phases: [
      { n: { fr: 'Bilan 3D', en: '3D assessment' } }, { n: { fr: 'Greffe et contrôle', en: 'Graft and check' }, d: 2 },
      { n: { fr: 'L’os se reconstruit', en: 'Bone rebuilds' }, d: 24 }, { n: { fr: 'Implants', en: 'Implants' }, d: 12 },
    ] },
  },
  'implants-sous-perioste': {
    faits: [
      { l: { fr: 'Fabrication', en: 'Made' }, v: { fr: 'Sur mesure', en: 'Custom' } },
      { l: { fr: 'Anesthésie', en: 'Anaesthesia' }, v: { fr: 'Générale, à la clinique', en: 'General, at the clinic' } },
      { l: { fr: 'Dents fixes', en: 'Fixed teeth' }, v: { fr: 'Le jour même', en: 'On the same day' } },
    ],
  },
  'reconstruction-complete': {
    faits: [
      { l: { fr: 'Implants', en: 'Implants' }, v: { fr: '4 à 6 par mâchoire', en: '4 to 6 per jaw' } },
      { l: { fr: 'Anesthésie', en: 'Anaesthesia' }, v: { fr: 'Locale ou générale', en: 'Local or general' } },
      { l: { fr: 'Dents provisoires', en: 'Temporary teeth' }, v: { fr: 'Souvent sous quelques jours', en: 'Often within days' } },
      { l: { fr: 'Durée totale', en: 'Total time' }, v: { fr: '4 à 8 mois', en: '4 to 8 months' } },
    ],
    duree: { unite: { fr: 'semaines', en: 'weeks' }, total: { fr: '4 à 8 mois', en: '4 to 8 months' }, phases: [
      { n: { fr: 'Bilan et plan 3D', en: 'Assessment, 3D plan' } }, { n: { fr: 'Chirurgie', en: 'Surgery' }, d: 1 },
      { n: { fr: 'Prothèse provisoire', en: 'Temporary prosthesis' }, d: 16 }, { n: { fr: 'Prothèse définitive', en: 'Final prosthesis' }, d: 4 },
    ] },
  },
  'dents-de-sagesse': {
    faits: [
      { l: { fr: 'Anesthésie', en: 'Anaesthesia' }, v: { fr: 'Locale, sédation ou générale', en: 'Local, sedation or general' } },
      { l: { fr: 'Intervention', en: 'Procedure' }, v: { fr: '30 min à 1 h', en: '30 min to 1 h' } },
      { l: { fr: 'Repos', en: 'Rest' }, v: { fr: '3 à 7 jours', en: '3 to 7 days' } },
    ],
    duree: { unite: { fr: 'jours', en: 'days' }, total: { fr: 'environ 2 semaines', en: 'about 2 weeks' }, phases: [
      { n: { fr: 'Intervention', en: 'Procedure' }, d: 1 }, { n: { fr: 'Gonflement', en: 'Swelling' }, d: 4 },
      { n: { fr: 'Cicatrisation', en: 'Healing' }, d: 9 },
    ] },
  },
  'chirurgie-plastique-parodontale': {
    faits: [
      { l: { fr: 'Anesthésie', en: 'Anaesthesia' }, v: { fr: 'Locale', en: 'Local' } },
      { l: { fr: 'Intervention', en: 'Procedure' }, v: { fr: '≈ 1 h', en: '≈ 1 h' } },
      { l: { fr: 'Cicatrisation', en: 'Healing' }, v: { fr: '2 à 3 semaines', en: '2 to 3 weeks' } },
    ],
    duree: { unite: { fr: 'semaines', en: 'weeks' }, total: { fr: '1 à 2 mois', en: '1 to 2 months' }, phases: [
      { n: { fr: 'Bilan', en: 'Assessment' } }, { n: { fr: 'Gencive apaisée', en: 'Gum settled' }, d: 3 },
      { n: { fr: 'Greffe', en: 'Graft' }, d: 1 }, { n: { fr: 'Cicatrisation', en: 'Healing' }, d: 3 },
    ] },
  },
  'repositionnement-levre-superieure': {
    faits: [
      { l: { fr: 'Anesthésie', en: 'Anaesthesia' }, v: { fr: 'Locale', en: 'Local' } },
      { l: { fr: 'Intervention', en: 'Procedure' }, v: { fr: 'Moins d’1 h', en: 'Under 1 h' } },
      { l: { fr: 'Cicatrice', en: 'Scar' }, v: { fr: 'À l’intérieur de la lèvre', en: 'Inside the lip' } },
    ],
    duree: { unite: { fr: 'jours', en: 'days' }, total: { fr: 'environ 10 jours', en: 'about 10 days' }, phases: [
      { n: { fr: 'Intervention', en: 'Procedure' }, d: 1 }, { n: { fr: 'Gêne au sourire', en: 'Tight smile' }, d: 4 },
      { n: { fr: 'Points retirés', en: 'Stitches out' }, d: 5 },
    ] },
  },
  'anesthesie-generale': {
    faits: [
      { l: { fr: 'Où', en: 'Where' }, v: { fr: 'À la clinique', en: 'At the clinic' } },
      { l: { fr: 'Anesthésiste', en: 'Anaesthetist' }, v: { fr: 'Vu au moins 48 h avant', en: 'Seen 48 h before at least' } },
      { l: { fr: 'Hospitalisation', en: 'Stay' }, v: { fr: 'Sortie le jour même ou hospitalisation d’un jour', en: 'Home the same day or a one-day stay' } },
      { l: { fr: 'Retour', en: 'Going home' }, v: { fr: 'Accompagné, sans conduire', en: 'With someone, no driving' } },
    ],
  },
  'impression-3d': {
    faits: [
      { l: { fr: 'Examen', en: 'Scan' }, v: { fr: 'Radiographie 3D', en: '3D X-ray' } },
      { l: { fr: 'Empreinte', en: 'Impression' }, v: { fr: 'Numérique, sans pâte', en: 'Digital, no paste' } },
      { l: { fr: 'Préparation', en: 'Planning' }, v: { fr: 'Quelques jours', en: 'A few days' } },
      { l: { fr: 'Guide', en: 'Guide' }, v: { fr: 'Imprimé sur mesure', en: 'Custom printed' } },
    ],
    duree: { unite: { fr: 'jours', en: 'days' }, total: { fr: 'environ 1 semaine avant l’intervention', en: 'about 1 week before the procedure' }, phases: [
      { n: { fr: 'Examen 3D', en: '3D scan' }, d: 1 }, { n: { fr: 'Planification', en: 'Planning' }, d: 3 },
      { n: { fr: 'Impression', en: 'Printing' }, d: 2 }, { n: { fr: 'Intervention', en: 'Procedure' }, d: 1 },
    ] },
  },
};
