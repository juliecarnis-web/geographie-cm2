// Tests de la banque de QCM (mode Réviser et mode QCM au TNI) : node tests/qcm.mjs (inclus dans npm test).
// Repris de l'appli « Histoire CM2 », adapté à la géographie (mots-clés, documents).
// 1. Taille : 40 questions par chapitre, au moins un tiers de vocabulaire (type 'v').
// 2. Format : 4 propositions distinctes (casse, espaces, ponctuation, apostrophes ignorées), une seule bonne réponse, explication.
// 3. Bonne réponse jamais trahie par sa longueur : au plus 10 % plus longue que la plus longue des mauvaises ;
//    dans toute la banque, la bonne réponse n'est la plus longue que dans 30 % des questions au plus.
// 4. Doublons : aucune question identique ou presque (mêmes mots dans l'énoncé), dans toute la banque.
// 5. Typographie française, longueurs (énoncé <= 45 mots, proposition <= 18 mots).
// 6. Couverture : chaque mot-clé de la leçon (lieux, vocabulaire, notions, chiffres) est testé par au moins une question
//    (dans l'énoncé ou la bonne réponse) ; aucun nom propre absent de la leçon (ou du document affiché avec la question).
// 7. Documents : toute question qui parle d'un plan, d'une carte, d'une photographie, d'un graphique, d'un schéma… affiche
//    ce document (6ᵉ champ, document de la même notion) ; une question à exemple ('e') donne son indice dans l'explication.
// 8. Rotation : les questions jamais vues ou vues il y a le plus longtemps passent d'abord ; l'ordre change d'une série à l'autre.
import { QCM, buildConceptSet, buildConcept } from '../public/js/content/qcm.js';
import { DOCS, byDoc } from '../public/js/content/docs.js';
import { G } from '../public/js/content/geo.js';
import { NOTIONS } from '../public/js/content/notions.js';
import { createRng } from '../public/js/lib.js';

let failures = 0, total = 0;
const ok = (cond, where, msg) => { total++; if (!cond) { failures++; if (failures < 80) console.error(`✗ ${where} — ${msg}`); } };
const flat = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/[  ]/g, ' ');
const norm = (s) => flat(s).replace(/[^a-z0-9]/g, '');
const words = (s) => String(s).trim().split(/\s+/).length;
const all = Object.entries(QCM).flatMap(([id, qs]) => qs.map((q, i) => ({ id, i, code: `G${id}-${String(i + 1).padStart(2, '0')}`, q })));

// 1-3, 5, 7
let longest = 0;
const DOCWORD = /(\b(sur|d’apr[eè]s|dans) (le|la|l’|les|ce|cette) |^(le|la|l’) )(plan|carte|cartes|planisph[eè]re|photographie|graphique|sch[ée]ma|infographie|image|vue a[ée]rienne)\b/i;
for (const [id, qs] of Object.entries(QCM)) {
  ok(qs.length === 40, id, `${qs.length} questions au lieu de 40`);
  const voc = qs.filter((q) => q[4] === 'v').length;
  ok(voc * 3 >= qs.length, id, `${voc} questions de vocabulaire, moins d’un tiers`);
  qs.forEach((q, i) => {
    const where = `G${id}-${String(i + 1).padStart(2, '0')}`, [s, good, bad, why, type, doc] = q;
    ok(Array.isArray(bad) && bad.length === 3, where, 'il faut 3 mauvaises réponses');
    ok(new Set([good, ...bad].map(norm)).size === 4, where, 'propositions identiques');
    ok(why && why.trim().length > 10, where, 'explication vide');
    ok(['', 'v', 'e'].includes(type), where, `type inconnu « ${type} »`);
    const L = good.length, M = Math.max(...bad.map((b) => b.length));
    ok(L <= M * 1.1, where, `bonne réponse trop longue (${L} contre ${M})`);
    if (L > M) longest++;
    ok(words(s) <= 45, where, 'énoncé de plus de 45 mots');
    for (const o of [good, ...bad]) ok(words(o) <= 18, where, `proposition de plus de 18 mots : ${o}`);
    for (const t of [s, good, ...bad, why]) {
      ok(!t.includes("'"), where, `apostrophe droite : ${t}`);
      ok(!/ [?!:;]/.test(t) && !/[^\s  \d][?!;]/.test(t), where, `espace insécable manquante avant ? ! : ; : ${t}`);
      ok(!/«(?![  ])|(?<![  ])»/.test(t), where, `espace insécable manquante dans les guillemets : ${t}`);
    }
    ok(/^[A-ZÀÂÉÈÊÎÔÙÛÇŒ«0-9]/.test(s) && /[?.]$/.test(s), where, 'l’énoncé commence par une majuscule et finit par ? ou .');
    ok(/^[A-ZÀÂÉÈÊÎÔÙÛÇŒ«0-9]/.test(why) && /[.!»)]$/.test(why), where, 'l’explication commence par une majuscule et finit par un point');
    // 7. Documents
    if (doc) {
      ok(byDoc[doc]?.notion === id, where, `document ${doc} absent ou d’une autre notion`);
      ok(type === 'e', where, 'une question appuyée sur un document est de type « e »');
      ok(buildConcept(id, i).texte.includes('figure class="doc mini"'), where, 'la miniature du document doit s’afficher');
    }
    ok(!DOCWORD.test(s) || !!doc, where, `l’énoncé cite un document qui n’est pas affiché : ${s}`);
    if (type === 'e') ok(/^Indice/.test(why), where, 'une question à exemple donne son indice : l’explication commence par « Indice »');
  });
}
ok(longest / all.length <= 0.3, 'banque', `la bonne réponse est la plus longue dans ${longest} questions sur ${all.length}`);

// 4. Doublons
const toks = (s) => new Set(flat(s).replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter((w) => w.length > 2));
for (let a = 0; a < all.length; a++) {
  for (let b = a + 1; b < all.length; b++) {
    const A = all[a], B = all[b], x = toks(A.q[0]), y = toks(B.q[0]);
    const inter = [...x].filter((w) => y.has(w)).length, jac = inter / (x.size + y.size - inter);
    ok(norm(A.q[0]) !== norm(B.q[0]), `${A.code} / ${B.code}`, 'même énoncé');
    ok(jac < 0.8, `${A.code} / ${B.code}`, `énoncés presque identiques (${jac.toFixed(2)})`);
    ok(!(jac >= 0.5 && norm(A.q[1]) === norm(B.q[1])), `${A.code} / ${B.code}`, 'même question, même réponse');
  }
}

// 6. Couverture des mots-clés de la leçon (énoncé ou bonne réponse d'au moins une question du chapitre)
const KEYS = {
  '00': ['deplacement', 'moyen de transport', 'reseau', 'infrastructure', 'durable', 'accessibilite', 'transport en commun', 'mobilites douces', 'covoiturage',
    'Limoges', 'Haute-Vienne', 'Nouvelle-Aquitaine', 'France', 'Europe', 'Vienne', 'train', 'velo', 'bus', 'voiture', 'ecologique', 'parking relais',
    'campagne', 'montagne', 'grands axes', 'nord', 'ouest', '5 km', '1 kg'],
  '01': ['mobilite', 'reseau de transport', 'flux', "pole d'echanges", 'developpement durable', 'transport durable', 'liaison internationale', 'tunnel',
    'Paris', 'New York', 'Atlantique', 'Tokyo', 'Japon', 'Asie', 'Mumbai', 'Manche', 'Malacca', 'Massif central', 'avion', 'train', 'bateau',
    'ouest', 'ponts', 'aeroports', 'equite', '20 fois'],
  '02': ['reseau', 'Internet', 'donnee numerique', 'cable sous-marin', 'centre de donnees', 'fracture numerique', 'pole connecte', "station d'atterrissement",
    'New York', 'Londres', 'Shanghai', 'Tokyo', 'Marseille', 'Mediterranee', 'Atlantique', 'Pacifique', 'satellites', 'antennes', 'energie',
    'grands axes', '500'],
  '03': ['habiter', 'amenagement', 'ecoquartier', 'mobilites douces', 'developpement durable', 'recyclage', 'cadre de vie', 'reemploi',
    'Portes-Ferrees', 'centre-ville', 'Vienne', 'Sud Romanet', 'Limoges', 'Haute-Vienne', 'Nouvelle-Aquitaine', 'logement', 'services', 'loisirs',
    'transports collectifs', 'espaces verts', 'trie', 'reutiliser', 'image de synthese', 'toit vegetalise', 'energies renouvelables', 'collectivites'],
};
for (const [id, keys] of Object.entries(KEYS)) {
  const hay = QCM[id].map((q) => flat(`${q[0]} ${q[1]}`)).join(' | ');
  for (const k of keys) ok(hay.includes(flat(k)), `${id} couverture`, `mot-clé de la leçon jamais testé : ${k}`);
}
// Noms propres : présents dans la leçon (Je retiens, pièges, méthode, repères, vocabulaire, « Ici / ailleurs »,
// « Savais-tu ? », titres des documents) ou dans le document affiché avec la question. Prénoms inventés des exemples admis.
const PRENOMS = ['Inès', 'Nina', 'Lina'];
const strip = (h) => String(h).replace(/<[^>]+>/g, ' ');
const lesson = Object.fromEntries(NOTIONS.filter((n) => n.ready).map((n) => [n.id, flat(strip(JSON.stringify([n.retiens, n.procedure, G[n.id], DOCS.filter((d) => d.notion === n.id).map((d) => d.titre)])))]));
for (const { id, code, q } of all) {
  const ctx = lesson[id] + (q[5] ? flat(JSON.stringify(byDoc[q[5]])) : '');
  for (const part of [q[0], q[1]]) {
    const w = part.split(/[\s –]+/);
    w.forEach((x, k) => {
      const name = x.replace(/^[«(]+|[»),.?!:;]+$/g, '').replace(/^(l|d|qu)’/i, '');
      if (k === 0 || /[.?!:→«]$/.test(w[k - 1]) || !/^[A-ZÀÂÉÈÊÎÔÙÛÇ]/.test(name) || PRENOMS.includes(name)) return;
      ok(ctx.includes(flat(name)), code, `nom absent de la leçon : ${name}`);
    });
  }
}

// 8. Rotation : 4 séries de 10 questions d'une notion de 40 → les 40 questions, chacune une fois ; l'ordre change selon le tirage.
{
  const seen = {}; const got = []; let tick = 0;
  for (let s = 0; s < 4; s++) {
    const set = buildConceptSet({ ids: ['03'], count: 10, rng: createRng(11 + s), seen, mark: false });
    tick++; for (const ex of set) { seen[ex.key] = tick; got.push(ex.key); }
  }
  ok(new Set(got).size === 40, 'rotation', `4 séries de 10 devraient couvrir les 40 questions (${new Set(got).size})`);
  const a = buildConceptSet({ ids: ['03'], count: 10, rng: createRng(1), seen: {}, mark: false }).map((e) => e.key).join();
  const b = buildConceptSet({ ids: ['03'], count: 10, rng: createRng(2), seen: {}, mark: false }).map((e) => e.key).join();
  ok(a !== b, 'rotation', 'deux tirages donnent la même série dans le même ordre');
  const mix = buildConceptSet({ ids: Object.keys(QCM), count: 8, rng: createRng(4), seen: {}, mark: false });
  ok(new Set(mix.map((e) => e.notion)).size === 4, 'rotation', 'une série de 8 sur 4 chapitres doit toucher les 4 chapitres');
}

const voc = all.filter((x) => x.q[4] === 'v').length, ex = all.filter((x) => x.q[4] === 'e').length, docs = all.filter((x) => x.q[5]).length;
console.log(`QCM : ${all.length} questions (${voc} de vocabulaire, ${ex} à exemple dont ${docs} avec document) ; bonne réponse la plus longue : ${longest} (${Math.round((longest * 100) / all.length)} %)`);
console.log(failures ? `✗ QCM : ${failures} échec(s) sur ${total} contrôles.` : `✓ QCM : ${total} contrôles, 0 échec(s).`);
process.exit(failures ? 1 : 0);
