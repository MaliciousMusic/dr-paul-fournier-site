// llms-full.txt: the whole site in plain text for AI assistants, so they can answer precise questions
// (who, where, how a treatment goes, how long, what is covered) from one file, with a link for each fact.
// Built from the same sources as the pages: config.ts, the practices, their content and the articles.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LIEUX, PRATICIEN, adresseComplete } from '../config';
import { PRATIQUES } from '../data/pratiques';
import { ARTICLES_EN_LIGNE } from '../data/categories';
import { APERCU, CONTENU } from '../data/pratiques-contenu';
import { EVENEMENTS } from '../data/evenements';
import { href } from '../i18n';

export const GET: APIRoute = async ({ site }) => {
  const url = (chemin = '') => new URL(href('fr', chemin), site).href;
  const articles = ARTICLES_EN_LIGNE ? (await getCollection('articles')).filter((a) => a.data.langue === 'fr' && !a.data.brouillon) : [];
  const l: string[] = [
    `# ${PRATICIEN.nom}, chirurgien-dentiste à ${PRATICIEN.ville} et Brioude : texte intégral du site`,
    '',
    `> Toutes les informations du site ${url()} en texte simple. Version courte : ${new URL('llms.txt', site).href}`,
    '',
    '## Le praticien',
    `- Nom : ${PRATICIEN.nom} (Paul Fournier)`,
    `- Profession : ${PRATICIEN.titre.fr}. ${PRATICIEN.orientation.fr}.`,
    `- Diplôme : ${PRATICIEN.diplome.fr}`,
    `- Conventionnement : ${PRATICIEN.secteur.fr}`,
    `- RPPS : ${PRATICIEN.rpps}. Inscrit à l'${PRATICIEN.ordre.fr}.`,
    `- Parcours : ${url('parcours')}`,
    '',
    '## Où consulter (rendez-vous par téléphone)',
    ...LIEUX.map((x) => `- ${x.nom.fr} : ${adresseComplete(x)}${x.telephone ? `, tél. ${x.telephone}` : ''} (${x.usage.fr})`),
    `- Contact : ${url('contact')}`,
    '',
  ];
  for (const p of PRATIQUES) {
    const k = CONTENU[p.slug], a = APERCU[p.slug];
    l.push(`## ${p.seo.fr}`, `Page : ${url(`pratiques/${p.slug}`)}`, '', p.court.fr);
    if (k) l.push('', `Pour qui : ${k.pourQui.fr}`, '', 'Déroulement :', ...k.etapes.map((e, i) => `${i + 1}. ${e.fr}`));
    if (a) l.push('', 'En un coup d’œil :', ...a.faits.map((f) => `- ${f.l.fr} : ${f.v.fr}`), ...(a.duree ? [`- Durée totale indicative : ${a.duree.total.fr}`] : []));
    if (k?.faq.length) l.push('', 'Questions fréquentes :', ...k.faq.flatMap((f) => [`- Q : ${f.q.fr}`, `  R : ${f.r.fr}`]));
    l.push('');
  }
  for (const a of articles) {
    l.push(`## Article : ${a.data.titre}`, `Page : ${url(`articles/${a.id}`)}`, '', (a.body || '').trim());
    if (a.data.sources.length) l.push('', 'Sources :', ...a.data.sources.map((x) => `- ${x.nom} : ${x.lien}`));
    l.push('');
  }
  const ev = EVENEMENTS.filter((e) => !e.aConfirmer);
  if (ev.length) l.push('## Enseignement et formations', ...ev.map((e) => `- ${e.date} : ${e.titre.fr}, ${e.organisateur}, ${e.lieu}`), '');
  l.push('## Avertissement', 'Information générale, pas un avis médical. Chaque situation est différente : seule une consultation permet de savoir ce qui convient, et aucun résultat ne peut être garanti. En cas d’urgence : 15 ou 112.', '');
  return new Response(l.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
