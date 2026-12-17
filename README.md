# Site du Dr Paul Fournier : squelette de démonstration

Version de travail du site vitrine du Dr Paul Fournier, chirurgien-dentiste à Clermont-Ferrand et Brioude.
Le contenu n'est pas validé et le site est fermé aux moteurs de recherche. Les textes peuvent contenir des informations à confirmer.

## Technique

- [Astro](https://astro.build), site statique en français et en anglais
- Hébergement : OVH (mutualisé), mise en ligne par `tools/deploy-ovh.sh` (SFTP, mot de passe saisi à la main)
- Variante possible : Cloudflare Pages (`PUBLIC_HOST=cloudflare`), avec une petite base D1 pour une liste de diffusion
- Démo publique : GitHub Pages, sans base de données ni formulaire actif

```bash
npm ci
npm run dev
```

`npm run build` construit le site, puis `tools/csp.mjs` calcule la politique de sécurité des scripts et `tools/htaccess.mjs` écrit le `.htaccess` d'OVH.

## Sécurité

- Aucun secret dans ce dépôt : les identifiants passent par les variables de l'hébergeur (`.env`, `.dev.vars` sont ignorés)
- `database_id` dans `wrangler.toml` est un exemple à remplacer au déploiement
- Pour signaler une faille : [formulaire privé de ce dépôt](https://github.com/MaliciousMusic/dr-paul-fournier-site/security/advisories/new)

## Droits

Tous droits réservés. Code, textes et images ne sont pas réutilisables sans autorisation.
