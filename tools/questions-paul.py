# Builds questions-pour-paul.pdf: a fillable form (AcroForm) listing what the site still needs from Paul.
# Run: python3 tools/questions-paul.py   (needs reportlab)
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, black
from reportlab.pdfbase.pdfmetrics import stringWidth

W, H = A4
M = 18 * mm
CW = W - 2 * M
NOIR, GRIS, FOND = HexColor('#141414'), HexColor('#666666'), HexColor('#F1F1EF')
c = canvas.Canvas('questions-pour-paul.pdf', pagesize=A4, pageCompression=1)
c.setTitle('Questions pour le Dr Paul Fournier : site internet')
c.setAuthor('Site du Dr Paul Fournier')
c.setSubject('Informations à fournir pour finaliser le site')
f = c.acroForm
y = H - M
page = 1
n = 0


def pied():
    c.setFont('Helvetica', 8)
    c.setFillColor(GRIS)
    c.drawString(M, 10 * mm, 'Questions pour le Dr Paul Fournier : site internet')
    c.drawRightString(W - M, 10 * mm, f'{page}')


def nouvelle():
    global y, page
    pied()
    c.showPage()
    page += 1
    y = H - M


def place(h):
    if y - h < 18 * mm:
        nouvelle()


def titre(t, sous=None):
    global y
    place(45 * mm)
    y -= 4 * mm
    c.setFillColor(NOIR)
    c.rect(M, y - 7 * mm, CW, 8 * mm, fill=1, stroke=0)
    c.setFillColor(HexColor('#FFFFFF'))
    c.setFont('Helvetica-Bold', 11)
    c.drawString(M + 3 * mm, y - 4.6 * mm, t.upper())
    y -= 11 * mm
    if sous:
        texte(sous, 8.5, GRIS)
    y -= 1 * mm


def texte(t, taille=9, couleur=NOIR, police='Helvetica', largeur=CW):
    global y
    c.setFont(police, taille)
    c.setFillColor(couleur)
    mots, ligne = t.split(), ''
    lignes = []
    for m in mots:
        essai = (ligne + ' ' + m).strip()
        if stringWidth(essai, police, taille) > largeur:
            lignes.append(ligne)
            ligne = m
        else:
            ligne = essai
    lignes.append(ligne)
    place(len(lignes) * (taille + 2.5) + 2)
    for l in lignes:
        y -= taille + 2.5
        c.drawString(M, y, l)
    y -= 1.5 * mm


def nom():
    global n
    n += 1
    return f'q{n:03d}'


def champ(label, h=7.5, multi=False, x=None, w=None, aide=None, tooltip=None):
    """A labelled text field. x, w in points: place side by side with colonnes()."""
    global y
    x = M if x is None else x
    w = CW if w is None else w
    c.setFont('Helvetica-Bold', 8.5)
    c.setFillColor(NOIR)
    c.drawString(x, y - 9, label)
    if aide:
        c.setFont('Helvetica', 7.5)
        c.setFillColor(GRIS)
        c.drawString(x + stringWidth(label, 'Helvetica-Bold', 8.5) + 5, y - 9, aide)
    hh = h * mm
    f.textfield(name=nom(), tooltip=tooltip or label, x=x, y=y - 11 - hh, width=w, height=hh,
                borderStyle='underlined', borderWidth=0.8, borderColor=HexColor('#999999'),
                fillColor=FOND, textColor=black, fontName='Helvetica', fontSize=9 if not multi else 9,
                fieldFlags='multiline' if multi else '', forceBorder=True)
    return 11 + hh + 4


def ligne(label, **kw):
    global y
    haut = 11 + kw.get('h', 7.5) * mm + 4
    place(haut + 4)
    y -= champ(label, **kw)


def colonnes(items, h=7.5):
    """items: list of (label, aide). Fields side by side."""
    global y
    k = len(items)
    gap = 5 * mm
    w = (CW - gap * (k - 1)) / k
    place(11 + h * mm + 8)
    haut = 0
    for i, (lab, aide) in enumerate(items):
        haut = champ(lab, h=h, x=M + i * (w + gap), w=w, aide=aide)
    y -= haut


def bloc(label, h=22, aide=None):
    ligne(label, h=h, multi=True, aide=aide)


def oui_non(question, aide=None):
    global y
    lw = CW - 66 * mm
    mots, lignes, cur = question.split(), [], ''
    for m in mots:
        t = (cur + ' ' + m).strip()
        if stringWidth(t, 'Helvetica-Bold', 8.5) > lw:
            lignes.append(cur); cur = m
        else:
            cur = t
    lignes.append(cur)
    haut = 6 + len(lignes) * 11 + (11 if aide else 0) + 8
    place(haut + 4)
    c.setFont('Helvetica-Bold', 8.5)
    c.setFillColor(NOIR)
    for i, l in enumerate(lignes):
        c.drawString(M, y - 10 - i * 11, l)
    if aide:
        c.setFont('Helvetica', 7.5)
        c.setFillColor(GRIS)
        c.drawString(M, y - 10 - len(lignes) * 11, aide)
    xx = W - M - 60 * mm
    for i, lab in enumerate(['Oui', 'Non', 'Plus tard']):
        bx = xx + i * 21 * mm
        f.checkbox(name=nom(), tooltip=f'{question} : {lab}', x=bx, y=y - 14, size=11, borderColor=HexColor('#777777'),
                   fillColor=FOND, textColor=black, buttonStyle='check', borderWidth=0.8, forceBorder=True)
        c.setFont('Helvetica', 8.5)
        c.setFillColor(NOIR)
        c.drawString(bx + 14, y - 11.5, lab)
    y -= haut


JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']


def horaires(lieu):
    global y
    place(90 * mm)
    texte(f'Horaires : {lieu}', 9.5, NOIR, 'Helvetica-Bold')
    texte('Écrivez les plages, par exemple 09:00-12:00 et 14:00-19:00. Écrivez "Fermé" si le cabinet ne reçoit pas ce jour-là.', 7.5, GRIS)
    y -= 2 * mm
    for j in JOURS:
        place(11 * mm)
        c.setFont('Helvetica', 8.5)
        c.setFillColor(NOIR)
        c.drawString(M, y - 10, j)
        f.textfield(name=nom(), tooltip=f'{lieu} : {j}', x=M + 24 * mm, y=y - 14, width=CW - 24 * mm, height=6.5 * mm,
                    borderStyle='underlined', borderWidth=0.8, borderColor=HexColor('#999999'), fillColor=FOND,
                    textColor=black, fontName='Helvetica', fontSize=9, forceBorder=True)
        y -= 9 * mm
    y -= 2 * mm


# ---------------------------------------------------------------- cover
c.setFillColor(NOIR)
c.rect(0, H - 62 * mm, W, 62 * mm, fill=1, stroke=0)
c.setFillColor(HexColor('#FFFFFF'))
c.setFont('Helvetica-Bold', 24)
c.drawString(M, H - 30 * mm, 'Questions pour le Dr Paul Fournier')
c.setFont('Helvetica', 12)
c.drawString(M, H - 40 * mm, 'Pour finaliser votre site internet')
c.setFont('Helvetica', 9)
c.drawString(M, H - 52 * mm, 'Version noir et blanc du site, en ligne : maliciousmusic.github.io/dr-paul-fournier-site')
y = H - 72 * mm
texte('Ce document se remplit directement sur l\'ordinateur (Adobe Acrobat Reader, Aperçu sur Mac, un navigateur) : cliquez dans un cadre gris et écrivez. '
      'Enregistrez, puis renvoyez le fichier.', 10)
texte('Vous pouvez laisser une question vide : le site gardera simplement un blanc à cet endroit. '
      'Tout ce qui est écrit ici sera relu avec vous avant d\'être mis en ligne.', 10)
y -= 3 * mm
texte('Ce qui est déjà sur le site et que nous vous demandons de confirmer :', 9.5, NOIR, 'Helvetica-Bold')
for t in ['Les adresses et les numéros de téléphone des cabinets de Clermont-Ferrand (Jaude) et de Brioude, repris de Santé.fr',
          'Les trois formations de la liste des événements, trouvées sur Eugenol',
          'L\'épisode du podcast Les Gueules du Dentaire (2022)',
          'Le texte d\'un article sur les dents de sagesse, écrit en brouillon']:
    texte('•  ' + t, 9)
y -= 3 * mm
texte('Règles du site, à votre demande ou par la déontologie : pas de témoignage de patient, pas de promesse de résultat, '
      'aucun patient reconnaissable dans les images, aucun titre que l\'Ordre ne reconnaît pas.', 8.5, GRIS)

titre('0. Vous', 'Pour savoir qui remplit ce document.')
colonnes([('Nom et prénom', None), ('Date', None)])
colonnes([('Téléphone pour un rappel', None), ('E-mail pour un rappel', None)])

# ---------------------------------------------------------------- 1
titre('1. Votre identité professionnelle', 'Ces informations apparaissent en bas de chaque page et dans les mentions légales.')
colonnes([('Numéro RPPS', '(11 chiffres)'), ('Numéro d\'Ordre', 'si vous en avez un')])
ligne('Titre exact, tel qu\'il est inscrit à l\'Ordre', aide='ex. Chirurgien-dentiste')
oui_non('Détenez-vous la qualification en chirurgie orale reconnue par l\'Ordre ?',
        'Si oui, nous pouvons écrire "chirurgien oral". Si non, le site dit : "Oriente sa pratique aux actes d\'odontologie chirurgicale".')
ligne('Forme juridique et numéro d\'immatriculation', aide='ex. SELARL, société civile, libéral, SIRET')
colonnes([('Numéro de TVA', 'si vous y êtes soumis'), ('Département de votre conseil de l\'Ordre', None)])
ligne('Adresse du siège de votre activité')
colonnes([('Téléphone affiché dans les mentions légales', None), ('E-mail affiché dans les mentions légales', None)])
ligne('E-mail direct pour les confrères', aide='celui où un confrère vous écrit pour adresser un patient')
oui_non('Cette adresse e-mail est-elle une messagerie sécurisée de santé ?', 'Par exemple MSSanté, pour transmettre un dossier.')

# ---------------------------------------------------------------- 2
titre('2. Vos lieux d\'exercice', 'Santé.fr indique les deux cabinets. Corrigez ce qui est faux, complétez ce qui manque.')
place(60 * mm)
texte('Cabinet de Jaude, Clermont-Ferrand', 10, NOIR, 'Helvetica-Bold')
texte('Adresse actuelle sur le site : 8 rue Maréchal Foch, 63000 Clermont-Ferrand. Téléphone : 04 73 75 80 58.', 8.5, GRIS)
ligne('Adresse exacte si différente', aide='sinon, laissez vide')
colonnes([('Téléphone', None), ('Prise de rendez-vous', 'téléphone, Doctolib...')])
oui_non('Le cabinet est-il accessible aux personnes à mobilité réduite ?')
ligne('Parking, tram, accès', aide='ce qu\'il faut savoir pour venir')
horaires('Cabinet de Jaude')
place(60 * mm)
texte('Cabinet de Brioude', 10, NOIR, 'Helvetica-Bold')
texte('Adresse actuelle sur le site : 40 avenue Léon Blum, 43100 Brioude. Téléphone : 04 71 50 25 20.', 8.5, GRIS)
ligne('Adresse exacte si différente', aide='sinon, laissez vide')
colonnes([('Téléphone', None), ('Prise de rendez-vous', 'téléphone, Doctolib...')])
oui_non('Le cabinet est-il accessible aux personnes à mobilité réduite ?')
ligne('Parking, accès', aide='ce qu\'il faut savoir pour venir')
horaires('Cabinet de Brioude')
place(60 * mm)
texte('La clinique (anesthésie générale)', 10, NOIR, 'Helvetica-Bold')
texte('Le site donne le numéro de Jaude pour la clinique. L\'adresse est encore à donner.', 8.5, GRIS)
ligne('Nom de la clinique')
ligne('Adresse complète')
colonnes([('Téléphone de la clinique', 'si différent de Jaude'), ('Les patients s\'y rendent', 'jours de la semaine')])
horaires('La clinique')

# ---------------------------------------------------------------- 3
titre('3. Votre équipe', 'Deux personnes apparaissent sur la page d\'accueil. Elles doivent être d\'accord pour y figurer.')
for nm in ['Élodie Galtier', 'Alexandrine']:
    place(60 * mm)
    texte(nm, 10, NOIR, 'Helvetica-Bold')
    colonnes([('Nom de famille complet', None), ('Fonction', 'ex. assistante dentaire')])
    colonnes([('Fonction en anglais', None), ('Photo', 'nom du fichier envoyé')])
    oui_non(f'{nm.split()[0]} accepte d\'apparaître sur le site, avec sa photo')
ligne('Autres personnes à ajouter', aide='nom, fonction')

# ---------------------------------------------------------------- 4
titre('4. Votre parcours', 'La page "Qui est le Dr Paul Fournier ?". Tout ce qui est écrit peut être justifié : gardez vos diplômes sous la main.')
bloc('Faculté, année de thèse, ville', 14)
bloc('Fonctions au CHU et à l\'université', 20, 'intitulés exacts, dates')
bloc('Diplômes universitaires et formations complémentaires', 26, 'avec le nom exact du diplôme')
oui_non('Un de ces diplômes n\'est-il pas un titre reconnu par l\'Ordre ?', 'Dans ce cas, le site le présente comme formation, pas comme titre.')
bloc('ITI (International Team for Implantology) : votre statut', 14, 'membre, fellow, section...')
bloc('Autres sociétés savantes', 14)
bloc('Publications et communications à citer', 26, 'titre, revue ou congrès, année, lien si possible')
bloc('Une phrase sur votre façon d\'exercer', 14, 'dans vos mots')

# ---------------------------------------------------------------- 5
titre('5. Vos pratiques', 'Le site présente huit pratiques. Pour chacune, nous avons besoin de vos mots, pas de ceux d\'un texte générique.')
texte('Pour chaque pratique : à qui elle s\'adresse, les grandes étapes, et ce que le patient doit savoir. '
      'Nous ne promettons aucun résultat. Vous pouvez aussi cocher "texte actuel validé" si ce qui est sur le site vous convient.', 8.5, GRIS)
for p in ['Les implants', 'La régénération osseuse', 'La reconstruction complète', 'Les dents de sagesse', 'La chirurgie plastique parodontale',
          'Le repositionnement de la lèvre supérieure', 'L\'anesthésie générale et les patients anxieux', 'L\'impression 3D']:
    place(70 * mm)
    texte(p, 10, NOIR, 'Helvetica-Bold')
    oui_non('Le texte actuel du site est validé')
    bloc('À qui s\'adresse cette pratique ?', 15)
    bloc('Les étapes, de la première consultation à la fin', 20)
    bloc('Durée, anesthésie, suites habituelles', 15)
    ligne('Une question que vos patients posent souvent, et votre réponse', h=15, multi=True)

# ---------------------------------------------------------------- 6
titre('6. Formations et événements', 'Trois formations ont été trouvées sur Eugenol. Elles sont cachées au lancement si vous ne les confirmez pas.')
for t in ['Greffes osseuses et régénérations 3D (11 décembre 2025, Domimplant Formation, Clermont-Ferrand)',
          'La chirurgie orale pour les nuls (28 mars 2024, École de chirurgie orale Ambroise Paré, Clermont-Ferrand)',
          'La chirurgie orale pour les nuls (12 octobre 2023, École de chirurgie orale Ambroise Paré, Clermont-Ferrand)']:
    texte(t, 8.5, NOIR, 'Helvetica-Bold')
    oui_non('Je confirme que j\'y ai participé comme formateur')
    ligne('Rectification éventuelle', aide='date, lieu, rôle')
bloc('Prochains événements à annoncer', 22, 'titre, date, lieu, organisateur, lien d\'inscription')
bloc('Autres formations ou conférences passées à ajouter', 22)

# ---------------------------------------------------------------- 7
titre('7. Presse, podcasts, mentions')
texte('Épisode actuellement sur le site : Les Gueules du Dentaire, épisode 61 (2 juillet 2022).', 8.5, GRIS)
ligne('Lien direct vers cet épisode')
oui_non('Cet épisode peut rester sur le site')
bloc('Autres passages presse, radio, podcast, vidéo', 22, 'titre, média, date, lien')

# ---------------------------------------------------------------- 8
titre('8. Vidéos et photos', 'La vidéo de l\'accueil est une démonstration d\'un autre cabinet, en attendant la vôtre.')
oui_non('Voulez-vous faire filmer votre cabinet pour remplacer la vidéo de démonstration ?')
colonnes([('Date possible pour le tournage', None), ('Personnes qui apparaîtront', None)])
oui_non('Vos assistantes ont-elles donné leur accord écrit pour être filmées ?')
texte('Les quatre vidéos prévues. Cochez celles que vous pouvez fournir :', 8.5, GRIS)
for v in ['Vous présentez votre pratique', 'Une procédure, étape par étape', 'L\'impression 3D au service de la préparation', 'En images : formations et événements']:
    oui_non(v)
oui_non('Un patient reconnaissable, un nom ou une radiographie identifiante apparaît-il dans l\'un de ces films ?', 'Si oui, il faut un accord écrit du patient. Sinon, le film est flouté.')
ligne('Photos disponibles', aide='portrait, cabinet, salle de chirurgie, équipe')
ligne('Qui prend les photos ?', aide='un photographe, vous...')

# ---------------------------------------------------------------- 9
titre('9. Articles', 'Un article est écrit en brouillon : "Dents de sagesse : faut-il toujours les retirer ?".')
oui_non('Vous avez relu cet article')
bloc('Corrections à faire', 18)
bloc('Sources scientifiques que vous citez', 16, 'revues, recommandations HAS, etc.')
bloc('Les trois sujets d\'articles que vous voudriez voir sur le site', 18)

# ---------------------------------------------------------------- 10
titre('10. Les confrères qui vous adressent des patients', 'La page "Adresser un patient".')
bloc('Les situations pour lesquelles un confrère peut vous adresser un patient', 22, 'critères, ce que vous prenez ou non')
bloc('Que doit contenir une demande ?', 16, 'radios, scanner, compte rendu...')
ligne('Délai moyen de réponse')
oui_non('Un compte rendu est-il envoyé au confrère après l\'intervention ?')

# ---------------------------------------------------------------- 11
titre('11. La liste de diffusion', 'Un formulaire permet aux praticiens de s\'inscrire pour recevoir vos formations et événements.')
oui_non('Voulez-vous cette liste ?')
colonnes([('Qui envoie les messages ?', None), ('Fréquence souhaitée', None)])
ligne('Adresse e-mail pour les droits RGPD', aide='accès, suppression des données')
oui_non('Souhaitez-vous que des patients puissent aussi s\'inscrire ?', 'Aujourd\'hui, seuls les professionnels de santé le peuvent.')

# ---------------------------------------------------------------- 12
titre('12. Mise en ligne et technique', 'Ce que nous devons savoir pour publier.')
colonnes([('Nom de domaine souhaité', 'ex. paul-fournier.fr'), ('Possédez-vous déjà ce domaine ?', None)])
ligne('Chez quel prestataire est-il enregistré ?', aide='OVH, Gandi... et qui a l\'accès ?')
ligne('Adresse de votre site actuel, s\'il existe')
oui_non('Le site actuel doit-il être redirigé vers le nouveau ?')
ligne('E-mail professionnel avec le domaine du site', aide='ex. contact@... : souhaité ou non ?')
colonnes([('Fiche Google Business Profile', 'lien, si elle existe'), ('Compte Google qui la gère', None)])
bloc('Annuaires et profils à relier au site', 20, 'Eugenol, Doctolib, LinkedIn, Annuaire santé... avec les liens')
oui_non('Ces profils sont-ils bien les vôtres ?', 'Nous ne les relions au site que si vous le confirmez.')
oui_non('Voulez-vous une version anglaise visible des deux côtés ?', 'Le site existe en français et en anglais.')
ligne('Date souhaitée de mise en ligne')
oui_non('Le site peut-il être référencé par Google dès la mise en ligne ?', 'Aujourd\'hui il est fermé aux moteurs de recherche.')

# ---------------------------------------------------------------- 13
titre('13. Vos règles de déontologie', 'Pour éviter toute erreur avec l\'Ordre.')
oui_non('Avez-vous déjà fait relire votre site à votre conseil de l\'Ordre ?')
oui_non('Souhaitez-vous afficher des photos avant et après ?', 'Elles demandent un accord écrit du patient et la mention "pas de promesse de résultat".')
oui_non('Souhaitez-vous afficher vos tarifs ?')
ligne('Mention obligatoire à ajouter', aide='ex. information sur la médiation, honoraires, CMU')
bloc('Autre chose que nous aurions oublié', 30)
bloc('Ce que vous voudriez que le site fasse comprendre en dix secondes', 22)

pied()
c.save()
print('questions-pour-paul.pdf', page, 'pages,', n, 'champs')
