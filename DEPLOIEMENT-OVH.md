# Mise en ligne sur OVH : drpaulfournier.fr

État relevé le 17/12/2026 (`dig`, `curl`).

## Ce qui est déjà en place

| Élément | Valeur actuelle | État |
|---|---|---|
| Serveurs DNS | ns200.anycast.me, dns200.anycast.me (OVH) | OK |
| A / AAAA (domaine et www) | 51.91.236.255 / 2001:41d0:301::29 | Hébergement OVH, page « Site en construction » |
| Certificat HTTPS | Let's Encrypt, expire le 15/03/2027, renouvellement automatique | OK |
| MX (e-mail Zimbra) | mx1 (1), mx2 (5), mx3 (100) .mail.ovh.net | OK, **ne pas toucher** |
| SPF | `v=spf1 include:mx.ovh.com -all` | OK |
| DKIM | `ovhmo-selector-1._domainkey` (CNAME vers OVH) | OK |
| Autodiscover | SRV + CNAME vers mailconfig.ovh.net | OK |
| DMARC | `v=DMARC1; p=quarantine; adkim=s; aspf=s` (21/12/2026) | OK, passer à `p=reject` fin janvier 2027 |
| CAA | `0 issue "letsencrypt.org"` (21/12/2026) | OK |
| DNSSEC | activé, DS publié chez l'AFNIC (vérifié le 21/12/2026) | OK |

## 0. Avant la mise en ligne (bloquant)

- [ ] Paul a relu et validé chaque page de pratique, l'article et le Parcours (le site affiche « Rédigé et relu par »).
- [ ] Accord écrit d'Élodie Galtier et d'Alexandrine pour être nommées (sinon, prénoms seuls).
- [ ] Adresses et téléphones confirmés par Paul (la clinique reprend pour l'instant la ligne de Jaude).
- [ ] **Tarifs des principaux actes** dans `src/config.ts` (`tarifs`) : obligatoires sur le site (arrêté du 30 mai 2018).
- [ ] E-mail du cabinet, assureur RCP et zone couverte, horaires (`src/config.ts`).
- [ ] Logo définitif.
- [x] Démo GitHub Pages coupée et `.github/workflows/demo.yml` supprimé (21/12/2026), après le premier déploiement OVH.

## 1. Hébergement

Le domaine pointe déjà sur un cluster d'hébergement web OVH (page « Site en construction », certificat actif).
Dans l'espace client : **Web Cloud > Hébergements**. Vérifier que l'offre est liée à drpaulfournier.fr, puis noter :

- le **serveur SFTP** (`ftp.clusterXXX.hosting.ovh.net`) et le **login** (onglet FTP-SSH) ;
- le **dossier racine** du multisite (en général `www`) ;
- l'option **SSL** : Let's Encrypt, active.

Si aucune offre n'apparaît, il faut en commander une : l'offre **Perso** suffit (site statique, sans base de données).

## 2. Déploiement

```bash
sudo apt install lftp
OVH_SFTP_USER=xxxxx OVH_SFTP_HOST=ftp.clusterXXX.hosting.ovh.net ./tools/deploy-ovh.sh
```

Le script construit le site en mode public (`PUBLIC_LIVE=1`, `PUBLIC_HOST=ovh`), vérifie qu'il n'est plus en brouillon, puis copie `dist/` en SFTP (seuls les fichiers modifiés sont envoyés, les fichiers retirés sont supprimés).
Le `.htaccess` généré (`tools/htaccess.mjs`) applique :

- HTTPS obligatoire, `www` redirigé vers `drpaulfournier.fr` (301) ;
- les en-têtes de sécurité de `public/_headers` : CSP par empreintes, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP ;
- le cache long des fichiers `_astro/`, la compression, pas de listing de dossiers, la page 404 du site.

Le mot de passe SFTP n'est jamais écrit dans le dépôt : lftp le demande.

## 3. Zone DNS : à ajouter (Web Cloud > Noms de domaine > drpaulfournier.fr > Zone DNS)

| Type | Sous-domaine | Valeur | Pourquoi |
|---|---|---|---|
| TXT | `_dmarc` | `v=DMARC1; p=quarantine; adkim=s; aspf=s; rua=mailto:dmarc@drpaulfournier.fr` | Empêche qu'on envoie des e-mails au nom du cabinet. Créer l'adresse `dmarc@` dans Zimbra, ou retirer `rua`. Passer à `p=reject` après 4 semaines sans problème. |
| CAA | (vide) | `0 issue "letsencrypt.org"` | Seul Let's Encrypt peut émettre un certificat pour le domaine. |
| CAA | (vide) | `0 iodef "mailto:securite@drpaulfournier.fr"` | Adresse d'alerte en cas de demande refusée. |
| TXT | (vide) | `google-site-verification=…` | Propriété du domaine dans Google Search Console (étape 5). |

Ne pas modifier les A/AAAA, MX, SPF, DKIM ni autodiscover. Supprimer le TXT `1|www.drpaulfournier.fr` seulement si OVH l'indique (il sert à leur multisite).

**DNSSEC** : Noms de domaine > drpaulfournier.fr > onglet « Serveurs DNS » > activer DNSSEC (un clic, les DNS étant chez OVH).

## 4. Sécurité du compte et du domaine

- Espace client OVH : **double authentification** (clé de sécurité ou application), une seconde méthode, et les **10 codes de secours** rangés hors du PC. Sans rien de tout cela, OVH demande une pièce d'identité (réponse sous 72 h). E-mail de récupération **hors du domaine du site**.
- Facturation OVH : aucun projet Public Cloud (facturé à la consommation), aucune clé API inutile.
- Hébergement > FTP-SSH : pas d'accès SSH sur cette offre, rien à couper ; SFTP activé, à garder pour l'envoi (vu le 29/12/2026).
- **Clé du serveur** : OVH a renouvelé toutes les clés SSH/SFTP le 28/12/2026. Nouvelle clé vérifiée et enregistrée sur ce PC le 29/12/2026. Sur un autre PC : `ssh-keygen -R <serveur>`, se reconnecter, comparer l'empreinte au tableau de https://docs.ovhcloud.com/fr/guides/web-cloud/web-hosting/ssh-on-webhosting, puis accepter. Si elle diffère, ne pas taper le mot de passe.
- Sauvegardes OVH : aujourd'hui, hier, avant-hier, dimanche dernier et dimanche d'il y a 2 semaines, sans garantie. La vraie sauvegarde est le dépôt Git.
- Domaine : **verrouillé contre le transfert et la suppression** (vérifié au registre AFNIC le 29/12/2026), expire le 07/12/2029.
- Zimbra : mot de passe long et unique pour chaque boîte.
- Après la mise en ligne, vérifier la note des en-têtes : `https://securityheaders.com/?q=drpaulfournier.fr` (objectif A+) et `https://www.ssllabs.com/ssltest/analyze.html?d=drpaulfournier.fr` (objectif A).
- `/.well-known/security.txt` indique où signaler une faille (expire le 17/12/2027 : à renouveler).

## 5. Référencement après la mise en ligne

1. **Google Search Console** : ajouter une propriété « Domaine » `drpaulfournier.fr`, vérifier par le TXT DNS (étape 3), puis soumettre `https://drpaulfournier.fr/sitemap-index.xml`.
2. **Bing Webmaster Tools** : « Importer depuis Google Search Console » (aucune vérification de plus). Bing alimente aussi ChatGPT Search, DuckDuckGo et Copilot.
3. **Fiches d'établissement Google** (LE levier n°1 pour « dentiste Clermont-Ferrand », « dentiste Jaude », « dentiste Brioude ») : une par cabinet (Jaude, Brioude), catégorie principale « Dentiste », au nom « Dr Paul Fournier, chirurgien-dentiste », lien vers la page Contact. Nom, adresse et téléphone STRICTEMENT identiques au site, à Doctolib, aux Pages Jaunes et à l'Annuaire santé. Ajouter ensuite l'URL de chaque fiche dans `SAME_AS` (src/config.ts).
4. **Bing Places** (bing.com/forbusiness) : importer les fiches Google une fois celles-ci vérifiées.
5. **IndexNow** : automatique, `tools/deploy-ovh.sh` prévient Bing à chaque déploiement (clé dans `src/config.ts`, fichier `public/<clé>.txt`). Google ne l'utilise pas : lui, il passe par le sitemap.
6. Dans Search Console : « Inspection de l'URL » puis « Demander l'indexation » pour l'accueil et `/parcours/`.
7. Contrôler : `https://drpaulfournier.fr/robots.txt` (ouvert), `/llms.txt`, et le test des résultats enrichis de Google (accueil : Dentist ; parcours : ProfilePage).
8. **Interdits ordinaux** (R.4127-215 et s.) : pas de Google Ads ni de « référencement prioritaire » payant, pas d'avis ni de notes affichés sur le site, pas de superlatifs. Les avis Google existent d'eux-mêmes ; ne pas les solliciter sans l'avis du conseil départemental.

## Ce qu'OVH ne fait pas

La liste de diffusion (`functions/api`, base D1) ne fonctionne que sur Cloudflare. Avec `PUBLIC_HOST=ovh`, le formulaire est retiré de la page Événements, et la page Confidentialité le dit.
