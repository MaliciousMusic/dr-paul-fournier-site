#!/usr/bin/env bash
# Builds the live site and sends dist/ to the OVH web hosting, over SFTP (lftp mirror: only changed files, removed ones deleted,
# except the search engines' verification files and OVH's own files, which are left alone).
# Nothing secret here: the login comes from the environment or is asked for.
#   OVH_SFTP_USER=xxxxx OVH_SFTP_HOST=ftp.clusterXXX.hosting.ovh.net ./tools/deploy-ovh.sh
# Optional: PUBLIC_GOOGLE_VERIFICATION, PUBLIC_BING_VERIFICATION (meta tags; DNS verification is preferred, see DEPLOIEMENT-OVH.md)
set -euo pipefail
cd "$(dirname "$0")/.."
: "${OVH_SFTP_USER:?set OVH_SFTP_USER (OVH manager > Hébergements > FTP-SSH)}"
: "${OVH_SFTP_HOST:?set OVH_SFTP_HOST, e.g. ftp.cluster0XX.hosting.ovh.net}"
DOSSIER="${OVH_DOSSIER:-www}"

# the server's key must already be known: a first connection is checked by hand, never accepted blindly
ssh-keygen -F "$OVH_SFTP_HOST" >/dev/null || { echo "Unknown host key. Check its fingerprint in the OVH manager, then run once: ssh $OVH_SFTP_USER@$OVH_SFTP_HOST"; exit 1; }

# exactly the locked packages, signed by their registry and without a known serious flaw: otherwise nothing is sent
npm ci --ignore-scripts --no-fund
npm audit signatures
npm audit --omit=dev --audit-level=high

PUBLIC_LIVE=1 PUBLIC_HOST=ovh PUBLIC_DEMO= SITE_URL=https://drpaulfournier.fr BASE_PATH=/ npm run build
test -f dist/.htaccess && test -f dist/index.html && test -f dist/404.html
grep -q 'noindex' dist/index.html && { echo "dist is still a draft (noindex): stop"; exit 1; }

command -v lftp >/dev/null || { echo "lftp is needed: sudo apt install lftp"; exit 1; }
lftp -u "$OVH_SFTP_USER" "sftp://$OVH_SFTP_HOST" -e "
  set sftp:auto-confirm no; set net:max-retries 2;
  mirror --reverse --delete --verbose --parallel=4 --exclude-glob _headers --exclude-glob .DS_Store --exclude-glob 'google*.html' --exclude-glob 'BingSiteAuth.xml' --exclude-glob '.well-known/acme-challenge/' --exclude-glob '.ovhconfig' dist/ $DOSSIER/;
  bye"
# IndexNow: tells Bing (and Yandex, Seznam, Naver) that every page of the sitemap changed, so they recrawl now
KEY=$(grep -o "INDEXNOW_KEY = '[0-9a-f]*'" src/config.ts | grep -o "[0-9a-f]\{32\}")
URLS=$(grep -o '<loc>[^<]*</loc>' dist/sitemap-0.xml | sed 's/<[^>]*>//g' | python3 -c "import json,sys;print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))")
curl -s -o /dev/null -w "IndexNow: HTTP %{http_code}\n" -H 'Content-Type: application/json; charset=utf-8' https://api.indexnow.org/indexnow \
  -d "{\"host\":\"drpaulfournier.fr\",\"key\":\"$KEY\",\"keyLocation\":\"https://drpaulfournier.fr/$KEY.txt\",\"urlList\":$URLS}" || true
echo "Reminder: unpublish the GitHub Pages demo once the OVH site is live (DEPLOIEMENT-OVH.md, step 0)."
echo "Deployed. Check: curl -sI https://drpaulfournier.fr | grep -i 'content-security\|strict-transport'"
