// After the build: French typography in the text of French pages. Before : ; ? ! » and after «, the space becomes
// a narrow no-break space, so a colon or a question mark never starts a line on a phone.
// Only text between tags: scripts, styles and attributes are left as they are (the CSP hashes stay right).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] || 'dist';
const NNBSP = ' ';
let n = 0;
for (const f of readdirSync(DIST, { recursive: true }).map(String).filter((f) => f.endsWith('.html'))) {
  const p = join(DIST, f), html = readFileSync(p, 'utf8');
  if (!/<html[^>]*\blang="fr"/.test(html)) continue;
  const out = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/).map((s, i) => {
    if (i % 2) return s; // a tag, a script or a style
    return s.replace(/(\S)[  ]([:;?!»])/g, (m, a, b) => { n++; return a + NNBSP + b; }).replace(/«[  ]/g, () => { n++; return '«' + NNBSP; });
  }).join('');
  if (out !== html) writeFileSync(p, out);
}
console.log(`Typo: ${n} spaces made unbreakable`);
