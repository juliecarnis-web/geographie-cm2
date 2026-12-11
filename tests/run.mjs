// Tests : node tests/run.mjs  (ou npm test)
// 1. Documents : image présente, légende, droits ; chaque question a une seule bonne réponse et 3 pièges distincts ;
//    ce qui est demandé « d'après la légende » (auteur, date) est bien écrit dans la légende ; « la légende ne le dit pas » seulement si c'est vrai.
// 2. Connaissances (carte de repérage, espaces emboîtés, vocabulaire, conséquences, ici/ailleurs, justifier) : pas deux réponses défendables.
// 3. Chaque exercice possible : bonne réponse acceptée, chaque mauvaise refusée, méthode en 4 étapes.
// 4. QCM de la leçon : 4 options distinctes, une seule bonne réponse, explication non vide.
// 5. Notions, images des méthodes, séances (S'entraîner, TNI multi-niveaux), paliers « Documents ».
import { readFileSync, existsSync } from 'node:fs';
import { GENS, check, makeExercise, makeModel, counts, poolOf } from '../public/js/gen/index.js';
import { DOCS, PAIRS, byDoc } from '../public/js/content/docs.js';
import { G, TYPES as GTYPES } from '../public/js/content/geo.js';
import { ECRIT, SF } from '../public/js/content/ecrit.js';
import { ecritAll } from '../public/js/gen/ecrit.js';
import { BANDS, createRng } from '../public/js/lib.js';
import { QCM, buildConcept, buildConceptSet } from '../public/js/content/qcm.js';
import { NOTIONS, READY } from '../public/js/content/notions.js';
import { buildGroups, buildSession } from '../public/js/session.js';
import { RESSOURCES, TYPES } from '../public/js/content/ressources.js';
import { parseSelection } from '../public/js/prof.js';

let failures = 0, total = 0;
const fail = (where, msg) => { failures++; if (failures < 60) console.error(`✗ ${where} — ${msg}`); };
const ok = (cond, where, msg) => { total++; if (!cond) fail(where, msg); };
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
const flat = (s) => strip(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'");
const fileOk = (rel) => existsSync(new URL(`../public/${rel}`, import.meta.url));

// ───── 1. Documents ─────
const ids = new Set();
for (const d of DOCS) {
  const w = `document ${d.id}`;
  ok(!ids.has(d.id), w, 'identifiant en double'); ids.add(d.id);
  ok(fileOk(`assets/docs/${d.id}.jpg`), w, 'image absente');
  ok(GENS[d.notion], w, 'notion inconnue');
  ok(d.legende && d.alt && d.titre && d.credit && d.nature, w, 'légende, description, titre, crédit ou nature manquant');
  ok(['dp', 'ens'].includes(d.droits), w, 'droits : « dp » (domaine public) ou « ens » (document de l’enseignante)');
  if (d.auteur) ok(flat(d.legende).includes(flat(d.auteur).split(' ').pop()), w, `auteur « ${d.auteur} » absent de la légende`);
  if (d.date) ok(flat(d.legende + d.alt).includes(flat(d.date).replace(/-.*/, '')), w, `date « ${d.date} » absente de la légende`);
  d.q.forEach(([lv, band, q, good, bad, why], i) => {
    const wq = `${w} q${i + 1}`;
    ok([1, 2, 3].includes(lv) && ['un', 'explorer'].includes(band), wq, 'niveau ou palier invalide');
    ok(q && good && strip(why).length > 10, wq, 'question, réponse ou explication vide');
    ok(bad.length === 3 && new Set([good, ...bad].map(flat)).size === 4, wq, '3 pièges distincts de la réponse attendus');
    if (/ne le dit pas/.test(good)) ok(d.auteur === null, wq, '« la légende ne le dit pas » alors que l’auteur est connu');
    if (/^Qui a (peint|réalisé|dessiné)/.test(q) && !/ne le dit pas/.test(good)) ok(flat(d.legende).includes(flat(good.split(',')[0])), wq, 'l’auteur attendu n’est pas dans la légende');
    if (/^(En quelle année|De quand)/.test(q) && !/ne le dit pas/.test(good)) ok(flat(d.legende + d.alt).includes(flat(good).replace(/^(en|du|de) /, '')), wq, 'la date attendue n’est pas dans le document');
  });
  for (const [p, cat] of d.msi) ok(['montre', 'sait', 'imagine'].includes(cat) && p.length > 8, `${w} msi`, `catégorie invalide (${cat})`);
  if (d.msi.length) ok(d.msi.some((x) => x[1] === 'montre') && d.msi.some((x) => x[1] === 'imagine'), `${w} msi`, 'il faut au moins une phrase « montre » et une « imagine »');
}
PAIRS.forEach(([lv, a, b, q, good, bad, why], i) => {
  const w = `documents croisés ${i + 1} (${a} + ${b})`;
  ok(byDoc[a] && byDoc[b] && a !== b, w, 'document inconnu');
  ok(byDoc[a]?.notion === byDoc[b]?.notion, w, 'les deux documents doivent être de la même notion');
  ok([1, 2, 3].includes(lv) && bad.length === 3 && new Set([good, ...bad]).size === 4 && strip(why).length > 10, w, 'niveau, propositions ou explication invalides');
});

// ───── 2. Connaissances ─────
for (const [id, g] of Object.entries(G)) {
  const w = `connaissances ${id}`;
  ok(g.lieux.length >= 5 && g.vocab.length >= 6 && g.sens.length >= 4 && g.ici.length === 4 && g.justif.length >= 3 && g.emboites.length >= 1, w, 'contenu insuffisant');
  ok(byDoc[g.carte.doc]?.notion === id, w, 'carte de repérage absente ou d’une autre notion');
  for (const [l, t, o] of g.lieux) ok(GTYPES.includes(t) && l && o.length > 10, w, `lieu mal formé (${l})`);
  for (const list of [g.lieux, g.vocab, g.sens, g.ici]) ok(new Set(list.map((x) => x[0])).size === list.length && new Set(list.map((x) => x[list === g.lieux || list === g.ici ? 2 : 1])).size === list.length, w, 'doublon dans une liste');
  for (const c of g.emboites) ok(c.length >= 4 && c[c.length - 1] === 'le monde' && new Set(c).size === c.length, w, `espaces emboîtés mal formés (${c})`);
  for (const k of g.ico) ok(fileOk(`assets/lecon/${k}`), w, `pictogramme absent ${k}`);
  for (const x of g.ici) ok(fileOk(`assets/lecon/${x[3]}`), w, `photo absente ${x[3]}`);
  ok(fileOk(`assets/lecon/${g.savais[0]}`), w, 'image « Le savais-tu ? » absente');
  g.justif.forEach(([lv, q, good, bad, why], i) => ok([1, 2, 3].includes(lv) && bad.length === 3 && new Set([good, ...bad]).size === 4 && why, `${w} justif ${i + 1}`, 'propositions invalides'));
}

// ───── 3. Chaque exercice possible ─────
const perNotion = {};
for (const id of Object.keys(GENS)) {
  const pool = poolOf(id), keys = new Set();
  perNotion[id] = [1, 2, 3].map((l) => pool.filter((e) => e.level === l).length);
  for (const ex of pool) {
    const w = ex.key;
    ok(!keys.has(ex.key), w, 'exercice en double'); keys.add(ex.key);
    ok([1, 2, 3].includes(ex.level) && ex.notion === id && ex.tkey, w, 'niveau, notion ou tkey invalide');
    ok(ex.anyLen || BANDS.some((b) => b.id === ex.band), w, 'palier « Documents » manquant');
    ok(ex.solution?.length === 4 && ex.solution.every((s) => strip(s).length > 3), w, 'méthode en 4 étapes attendue');
    ok(strip(ex.answerHtml).length > 0 && ex.hint, w, 'réponse ou coup de pouce vide');
    if (ex.kind === 'choice') {
      const n = ex.choices.length;
      ok(n === 4 || (n === 3 && /\|msi\|/.test(ex.key)), w, `${n} propositions`);
      ok(new Set(ex.choices.map(flat)).size === n, w, 'propositions identiques');
      ok(ex.correct.length === 1, w, 'une seule bonne réponse attendue');
      ex.choices.forEach((_, k) => ok(check(ex, k).ok === ex.correct.includes(k), w, `proposition ${k + 1} mal évaluée`));
      ok(flat(ex.answerHtml).includes(flat(ex.choices[ex.correct[0]]).slice(0, 25)), w, 'la réponse affichée ne correspond pas à la bonne proposition');
    } else if (ex.kind === 'order') {
      ok(ex.items.length === ex.order.length && new Set(ex.order).size === ex.order.length, w, 'remise en ordre invalide');
      ok(check(ex, ex.order).ok && !check(ex, [...ex.order].reverse()).ok, w, 'ordre juste refusé ou ordre inversé accepté');
      // l'ordre attendu : une suite d'espaces emboîtés de la leçon, ou les étapes d'un document, dans leur ordre
      const chains = [...G[id].emboites];
      const inChain = chains.some((c) => ex.seq.every((x, k) => c.indexOf(x) >= 0 && (k === 0 || c.indexOf(x) > c.indexOf(ex.seq[k - 1]))));
      ok(inChain || ex.band === 'un', w, 'ordre des espaces faux (du plus petit au plus vaste)');
      ok(ex.order.every((L, k) => ex.q.includes(`aria-hidden="true">${L}</b><span class="sr-only">${L} : </span><span>${ex.seq[k].replace(/&/g, '&amp;')}</span>`)), w, 'lettres et éléments ne correspondent pas');
    } else ok(false, w, `type d’exercice inconnu ${ex.kind}`);
    // « Où ? » / « Quel lieu ? » : la bonne réponse est la seule qui corresponde au lieu
    if (/\|(ou|lieu)\|/.test(ex.key)) {
      const L = G[id].lieux, i = Number(ex.key.split('|')[2]);
      const pool = ex.key.includes('|ou|') ? L.map((x) => x[2]) : L.map((x) => x[0]);
      ok(ex.choices.every((c) => pool.includes(c)) && ex.choices[ex.correct[0]] === pool[i], w, 'proposition hors de la carte de repérage');
    }
  }
  const m = makeModel(id);
  ok(m.solution.length === 4 && check(m, m.correct[0]).ok, `exemple guidé ${id}`, 'exemple invalide');
  const rng = createRng(7);
  for (let i = 0; i < 600; i++) {
    const lv = 1 + (i % 3), ex = makeExercise(id, lv, rng);
    ok(ex.level === lv && ex.notion === id, `tirage ${id}`, `niveau ${lv} attendu, ${ex.level} obtenu`);
    if (ex.kind === 'choice') ok(check(ex, ex.correct[0]).ok, `tirage ${ex.key}`, 'bonne réponse refusée après mélange');
  }
}

// ───── 3 bis. « J'écris » ─────
const eids = new Set();
for (const t of ECRIT) {
  const w = `J’écris ${t.id}`;
  ok(!eids.has(t.id), w, 'identifiant en double'); eids.add(t.id);
  ok(GENS[t.notion] && SF[t.sf], w, 'notion ou savoir-faire inconnu');
  ok(t.docs.every((d) => byDoc[d]?.notion === t.notion) && t.docs.length <= 2, w, 'document inconnu ou d’une autre notion');
  ok(t.q.length > 20 && t.aide.length >= 2, w, 'consigne ou aide vide');
  ok(t.paras.length === 3 && t.paras.every((p) => p.length > 40) && new Set(t.paras).size === 3, w, 'la réponse type doit avoir 3 paragraphes distincts');
  // ce que la réponse type dit du document est bien dans sa légende (auteur, date)
  for (const d of t.docs.map((x) => byDoc[x])) if (d.auteur && t.paras.join(' ').includes(d.auteur.split(' ').pop())) ok(d.legende.includes(d.auteur.split(' ').pop()), w, `auteur ${d.auteur} absent de la légende`);
}
for (const id of Object.keys(GENS)) {
  ok(ECRIT.filter((t) => t.notion === id).length >= 6, `J’écris ${id}`, 'au moins 6 tâches par notion');
  ok(new Set(ECRIT.filter((t) => t.notion === id).map((t) => t.sf)).size === 4, `J’écris ${id}`, 'les 4 savoir-faire doivent être travaillés');
  for (const ex of ecritAll(id)) {
    ok(check(ex, 3).ok && check(ex, 2).ok && !check(ex, 1).ok && !check(ex, 0).valid, ex.key, 'étoiles mal évaluées');
    ok(ex.solution.length === 4, ex.key, 'méthode + 3 paragraphes attendus');
  }
  const s = buildSession({ ids: [id], count: 10, ecrit: 'avec', rng: createRng(5) });
  ok(s.filter((e) => e.kind === 'ecrit').length === 2, `S’entraîner ${id}`, '« avec » : 2 tâches d’écriture sur 10');
  ok(buildSession({ ids: [id], count: 5, ecrit: 'seul', rng: createRng(6) }).every((e) => e.kind === 'ecrit'), `S’entraîner ${id}`, '« seulement » : que des tâches d’écriture');
}

// ───── 3 ter. Place de la bonne réponse : A, B, C, D aussi souvent les unes que les autres ─────
{
  const pos = [0, 0, 0, 0];
  for (let i = 0; i < 600; i++) for (const e of buildSession({ ids: Object.keys(GENS), count: 10, level: 'mix', rng: createRng(1000 + i) })) if (e.kind === 'choice' && e.choices.length === 4) pos[e.correct[0]]++;
  const n = pos.reduce((a, b) => a + b, 0);
  ok(pos.every((v) => Math.abs(v / n - 0.25) < 0.03), 'place de la bonne réponse', `répartition A/B/C/D déséquilibrée : ${pos.map((v) => Math.round((v / n) * 100) + ' %').join(' / ')}`);
  console.log(`Place de la bonne réponse (S’entraîner, QCM à 4 propositions) : A ${Math.round(pos[0] / n * 100)} % · B ${Math.round(pos[1] / n * 100)} % · C ${Math.round(pos[2] / n * 100)} % · D ${Math.round(pos[3] / n * 100)} %`);
}

// ───── 4. QCM de la leçon ─────
for (const [id, list] of Object.entries(QCM)) {
  list.forEach(([q, good, bad, why], i) => {
    const w = `QCM ${id}#${i + 1}`;
    ok(q && good && why && strip(why).length > 5, w, 'question, réponse ou explication vide');
    ok(bad.length === 3 && new Set([good, ...bad].map(flat)).size === 4, w, '4 options distinctes attendues');
    ok(/\u00a0\?$/.test(q), w, 'la question doit finir par « ? », précédé d’une espace insécable');
    const ex = buildConcept(id, i, createRng(i));
    ok(ex.choices.length === 4 && ex.correct.length === 1 && ex.choices[ex.correct[0]] === good, w, 'une seule bonne réponse');
  });
  ok(list.length >= 10, `QCM ${id}`, 'au moins 10 questions');
}
ok(buildConceptSet({ ids: Object.keys(QCM), count: 20, rng: createRng(3) }).length === 20, 'QCM', 'série de 20');

// ───── 5. Notions, méthodes, séances ─────
for (const n of READY) {
  ok(n.retiens.points.length >= 3 && n.retiens.idea && n.retiens.traps.length, `notion ${n.id}`, 'leçon incomplète');
  ok(n.procedure.length === 4, `notion ${n.id}`, 'méthode en 4 étapes attendue');
  for (const st of n.procedure) for (const v of st.viz || []) {
    const src = v.html.match(/src="([^"]+)"/)?.[1];
    if (src) ok(fileOk(src), `notion ${n.id}`, `image absente ${src}`);
  }
  ok(GENS[n.id] && QCM[n.id] && G[n.id], `notion ${n.id}`, 'générateur, QCM ou connaissances manquants');
}
ok(NOTIONS.length === 4 && READY.length === 4, 'progression', '4 notions prêtes attendues (00 à 03)');
ok(READY.length === Object.keys(GENS).length, 'progression', 'chaque notion prête a son générateur');
for (let i = 0; i < 40; i++) {
  for (const len of ['toutes', ...BANDS.map((b) => b.id)]) {
    const g = buildGroups({ ids: Object.keys(GENS), count: 6, levels: [1, 2, 3], len, rng: createRng(i) });
    for (const grp of g) {
      ok(grp.cards.length >= 2, `séance TNI (${len})`, `au moins 2 niveaux côte à côte attendus (${grp.cards.map((c) => c.key)})`);
      ok(new Set(grp.cards.map((c) => c.tkey)).size === 1, `séance TNI (${len})`, `même document attendu pour tous les niveaux (${grp.cards.map((c) => c.tkey)})`);
    }
  }
  ok(buildSession({ ids: Object.keys(GENS), count: 15, level: 'mix', rng: createRng(i) }).length === 15, 'séance', '15 exercices');
}
for (const id of Object.keys(GENS)) for (const b of BANDS) for (let i = 0; i < 30; i++) {
  const e = makeExercise(id, 1 + (i % 3), createRng(i), { len: b.id });
  ok(e && e.notion === id && (e.anyLen || e.band === b.id), `palier ${id}/${b.id}`, 'aucun exercice pour ce palier');
}
// Ressources complémentaires (liens du manuel) : adresses https distinctes ; « Pour aller plus loin » s'ouvre dans un nouvel onglet
ok(RESSOURCES.length === 25 && new Set(RESSOURCES.map((r) => r.notion + r.url)).size === RESSOURCES.length, 'ressources', '25 liens du manuel attendus, sans doublon dans une notion');
for (const n of READY) ok(RESSOURCES.some((r) => r.notion === n.id && r.eleve) && n.retiens.liens?.length, `ressources ${n.id}`, 'aucun lien « Pour aller plus loin »');
for (const r of RESSOURCES) {
  const w = `ressource ${r.url}`;
  ok(NOTIONS.some((n) => n.id === r.notion), w, 'notion inconnue');
  ok(/^https:\/\/[^\s"<>]+$/.test(r.url), w, 'adresse https attendue');
  ok(TYPES[r.type] && r.titre && r.source, w, 'type, titre ou source manquant');
  if (r.doc) ok(byDoc[r.doc]?.notion === r.notion, w, `document ${r.doc} absent ou d’une autre notion`);
}
for (const n of READY) for (const l of n.retiens.liens || []) ok(/^https:\/\//.test(l.url) && l.titre && l.source, `notion ${n.id} liens`, 'lien « Pour aller plus loin » invalide');
const appJs = readFileSync(new URL('../public/js/app.js', import.meta.url), 'utf8');
ok(/class="box more"[\s\S]*target="_blank" rel="noopener noreferrer"/.test(appJs), 'Pour aller plus loin', 'les liens doivent s’ouvrir dans un nouvel onglet (target="_blank", rel="noopener")');
// Espace enseignant : données privées (prive/, absentes du dépôt public) et fichiers chiffrés (public/prof/)
ok(/^prive\/$/m.test(readFileSync(new URL('../.gitignore', import.meta.url), 'utf8')), '.gitignore', 'le dossier prive/ doit être ignoré par git');
if (existsSync(new URL('../prive/exercices.mjs', import.meta.url))) {
  const { EXERCICES: EX, SF: SFX } = await import('../prive/exercices.mjs');
  ok(EX.length === 24 && new Set(EX.map((e) => e.n)).size === EX.length, 'exercices du manuel', '24 exercices distincts attendus (00 à 35)');
  for (const e of EX) {
    const w = `exercice ${e.n}`;
    ok(/^[0-3][0-5]$/.test(e.n) && SFX[e.sf] && e.consigne && e.docs.length && e.blocs.length, w, 'numéro, savoir-faire, consigne, documents ou questions');
    ok(!/QCM|\bA\. |\bB\. Un|Consigne : Lis/.test(JSON.stringify(e).replace(/A\. dans le nord-est ; B\. dans le centre-ouest ; C\. dans l’extrême sud-est/, '')), w, 'le QCM ne doit pas être repris');
    for (const d of e.docs) ok(byDoc[d.app]?.notion === `0${e.n[0]}`, w, `document ${d.app} absent de l’appli ou d’une autre notion`);
    for (const b of e.blocs) for (const it of b.items) ok(it.q?.length > 5 && it.c?.length > 3, w, 'question ou correction vide');
  }
  const sel = parseSelection('00, 13 25 ; 20-21 ch1 99 x', EX);
  ok(JSON.stringify(sel.list) === JSON.stringify(['00', '13', '25', '20', '21', '10', '11', '12', '14', '15']) && sel.unknown.join() === '99,x', 'sélection', `lecture de « 00, 13 25 ; 20-21 ch1 99 x » : ${JSON.stringify(sel)}`);
  const s2 = parseSelection('00, 13, 25', EX);
  ok(s2.list.join() === '00,13,25' && !s2.unknown.length, 'sélection', 'lecture de « 00, 13, 25 »');
}
// PDF des BEX : dans prive/ (jamais publiés en clair), 2 pages par exercice, ordre = exercices du manuel ; bibliothèque PDF locale
if (existsSync(new URL('../prive/bex.json', import.meta.url))) {
  const bj = JSON.parse(readFileSync(new URL('../prive/bex.json', import.meta.url), 'utf8'));
  const { EXERCICES: EX } = await import('../prive/exercices.mjs');
  ok(JSON.stringify(bj.ordre) === JSON.stringify(EX.map((e) => e.n)) && bj.pages === 2 * EX.length, 'PDF des BEX', 'ordre ou nombre de pages différent des exercices du manuel');
  for (const f of ['bex.pdf', 'bex-lignes.pdf']) ok(readFileSync(new URL(`../prive/${f}`, import.meta.url)).subarray(0, 5).toString() === '%PDF-', `prive/${f}`, 'PDF absent ou illisible');
}
ok(existsSync(new URL('../public/js/vendor/pdf-lib.esm.min.js', import.meta.url)) && existsSync(new URL('../public/js/vendor/LICENSE-pdf-lib.txt', import.meta.url)), 'pdf-lib', 'bibliothèque PDF ou sa licence absente');
for (const f of ['cle.json', 'exos.bin', 'manuel.bin', 'bex.bin', 'bex-lignes.bin']) {
  const u = new URL(`../public/prof/${f}`, import.meta.url);
  if (!existsSync(u)) continue;
  const head = readFileSync(u).subarray(0, 4000).toString('latin1');
  ok(!/%PDF|Consigne|consigne|Observe|Limoges|cahier/.test(head), `public/prof/${f}`, 'fichier publié en clair : il doit être chiffré');
}
// Documents non repris (droits) : aucune trace dans l'appli publique
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
ok(html.includes('<title>Géographie CM2</title>') && html.includes('#8cc152'), 'index.html', 'titre ou couleur');
ok(readFileSync(new URL('../public/js/store.js', import.meta.url), 'utf8').includes("'cm2-geographie-v1'"), 'store.js', 'clé localStorage propre à l’appli');

console.log('\nExercices différents par notion, par palier « Documents » et par niveau (1 / 2 / 3) :');
for (const id of Object.keys(GENS)) {
  const docOnly = (b) => poolOf(id).filter((e) => e.band === b);
  const sans = poolOf(id).filter((e) => e.anyLen);
  console.log(`  ${id}  ${BANDS.map((b) => `${b.label} ${[1, 2, 3].map((l) => docOnly(b.id).filter((e) => e.level === l).length).join('/')}`).join(' · ')} · Sans document ${[1, 2, 3].map((l) => sans.filter((e) => e.level === l).length).join('/')}`);
  console.log(`      total ${perNotion[id].join(' / ')} (${perNotion[id].reduce((a, b) => a + b, 0)}) · QCM Réviser : ${QCM[id].length} · documents : ${DOCS.filter((d) => d.notion === id).length}`);
}
for (const id of Object.keys(GENS)) console.log(`  ${id}  J’écris : ${ECRIT.filter((t) => t.notion === id).length} tâches (× 3 niveaux)`);
console.log(`\n${failures ? '✗' : '✓'} ${total} contrôles, ${failures} échec(s).`);
process.exit(failures ? 1 : 0);
