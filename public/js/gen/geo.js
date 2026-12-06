// Fabriques d'exercices communes aux notions de géographie. Chaque notion (gen/nXX.js) les appelle avec ses propres données.
// Types : document (lire une carte, un graphique, une photographie ; présenter avec DANSS), « montre / sait / imagine »,
// deux documents croisés, carte de repérage (« Où ? », types d'espaces), espaces emboîtés et étapes à remettre dans l'ordre,
// vocabulaire, besoins → aménagements → conséquences, « Ici / ailleurs », « je justifie ».
import { DOCS, PAIRS, byDoc } from '../content/docs.js';
import { G, TYPES } from '../content/geo.js';
import { esc, shuffle, imgSrc, createRng } from '../lib.js';
import { mix } from './common.js';

const LET = ['A', 'B', 'C', 'D', 'E', 'F'];

// ───────────────────────── Affichage des documents ─────────────────────────
/** Un document, en grand, avec sa légende. n : « Document 1 » / « Document 2 » pour les documents croisés. */
export function figureHtml(d, n = null) {
  return `<figure class="doc"><img src="${imgSrc(d.id)}" alt="${esc(d.alt)}"><figcaption>${n ? `<b class="dnum">Document ${n}</b> ` : ''}${esc(d.legende)}</figcaption></figure>`;
}
export const docHtml = (d) => `<div class="texte image docs one">${figureHtml(d)}</div>`;
export const pairHtml = (a, b) => `<div class="texte image docs two">${figureHtml(a, 1)}${figureHtml(b, 2)}</div>`;

const HINT = {
  un: 'Relis le titre, la légende et la source du document : la réponse y est écrite.',
  explorer: 'Observe le document en entier : la légende, les couleurs, les points cardinaux, les plans (premier plan, arrière-plan).',
  croises: 'Cherche d’abord la réponse dans chaque document, puis relie les deux.',
};
const LOOK = {
  un: 'Je lis le titre, la légende et la source du document.',
  explorer: 'J’observe le document : la légende, les couleurs, les points cardinaux (nord en haut), les détails.',
};

const base = (notion, level, tkey, band) => ({ notion, level, tkey, viz: [], src: '', ...(band ? { band } : { anyLen: true }) });

// ───────────────────────── Questions sur un document ─────────────────────────
export function docQuestion(d, [level, band, q, ok, bad, why], i, rng) {
  const missing = /ne le dit pas/.test(ok);
  return {
    ...base(d.notion, level, d.id, band), kind: 'choice', key: `${d.notion}|doc|${d.id}|${i}`,
    instr: band === 'explorer' ? 'Observe le document, puis réponds.' : 'Lis le document et sa légende, puis réponds.',
    texte: docHtml(d), q: esc(q), qPlain: `${d.titre} : ${q}`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
    hint: missing ? 'Relis la légende : l’information demandée y est-elle écrite ?' : HINT[band],
    solution: [
      `Je lis la question : ${esc(q)}`,
      LOOK[band],
      missing ? 'La légende ne donne pas cette information : <b>je ne l’invente pas</b>.' : `Je repère l’indice : ${why}`,
      `Je réponds : <b>${esc(ok)}</b>`,
    ],
  };
}

// ───────────────────────── Ce que montre le document / ce que je sais / ce que j'imagine ─────────────────────────
export const MSI = { montre: 'Le document le montre.', sait: 'Je le sais grâce à la leçon.', imagine: 'Je l’imagine : ni le document ni la leçon ne le disent.' };
const MSI_ORDER = ['montre', 'sait', 'imagine'];
const MSI_WHY = {
  montre: 'je peux le voir ou le lire dans le document',
  sait: 'le document ne le dit pas, mais je l’ai appris dans la leçon',
  imagine: 'ce sont des pensées, des sentiments ou une suite que le document ne montre pas et que la leçon ne dit pas',
};

export function msiClassify(d, [phrase, cat], i) {
  const choices = MSI_ORDER.map((k) => MSI[k]);
  return {
    ...base(d.notion, 2, d.id, 'explorer'), kind: 'choice', key: `${d.notion}|msi|${d.id}|${i}`,
    instr: 'Observe le document. D’où vient cette information ?',
    texte: docHtml(d), q: `« ${esc(phrase)} »`, qPlain: `${d.titre} : « ${phrase} » — montre, sait ou imagine ?`,
    choices, correct: [MSI_ORDER.indexOf(cat)], stack: true, choiceMsgs: null, answerHtml: esc(MSI[cat]), // mélangées au tirage, comme les autres
    hint: 'Ce que je vois dans le document ? Ce que j’ai appris dans la leçon ? Ou ce que j’invente ?',
    solution: [
      `Je lis la phrase : « ${esc(phrase)} »`,
      'Je cherche dans le document : est-ce que je le vois, ou est-ce écrit ?',
      `Je réfléchis : ${MSI_WHY[cat]}.`,
      `Je réponds : <b>${esc(MSI[cat])}</b>`,
    ],
  };
}

/** Niveau 3 : choisir LA phrase d'une catégorie parmi 4 (les 3 autres d'autres catégories). */
export function msiPick(d, target, phrase, others, i, rng) {
  const Q = {
    imagine: 'Quelle phrase invente quelque chose que le document ne montre pas et que la leçon ne dit pas ?',
    montre: 'Quelle phrase décrit seulement ce que montre le document ?',
  }[target];
  return {
    ...base(d.notion, 3, d.id, 'explorer'), kind: 'choice', key: `${d.notion}|msi3|${d.id}|${target}|${i}`,
    instr: 'Observe le document, puis choisis.',
    texte: docHtml(d), q: esc(Q), qPlain: `${d.titre} : ${Q}`,
    ...mix(rng, phrase, others), stack: true, choiceMsgs: null, answerHtml: esc(phrase),
    hint: target === 'imagine' ? 'Une phrase qui invente parle de pensées, de sentiments ou d’une suite que l’on ne voit pas.' : 'Ce que montre le document, je peux le montrer du doigt sur l’image.',
    solution: [
      'Je relis chaque phrase.',
      'Pour chacune, je me demande : est-ce que je le vois dans le document ? est-ce que je l’ai appris dans la leçon ? ou est-ce que je l’invente ?',
      target === 'imagine' ? 'J’écarte les phrases que le document montre et celles que la leçon m’apprend.' : 'J’écarte les phrases qui viennent de la leçon et celles qui inventent.',
      `Je réponds : <b>${esc(phrase)}</b>`,
    ],
  };
}

export function msiAll(d, rng) {
  const out = [];
  (d.msi || []).forEach((x, i) => out.push(msiClassify(d, x, i)));
  for (const target of ['imagine', 'montre']) {
    const yes = d.msi.filter((x) => x[1] === target).map((x) => x[0]);
    const no = d.msi.filter((x) => x[1] !== target).map((x) => x[0]);
    if (no.length < 3) continue;
    yes.forEach((p, i) => out.push(msiPick(d, target, p, shuffle(rng, no).slice(0, 3), i, rng)));
  }
  return out;
}

// ───────────────────────── Deux documents croisés ─────────────────────────
const WHICH = ['le document 1', 'le document 2', 'les deux', 'aucun des deux'];
export function pairQuestion([level, a, b, q, ok, bad, why], i, rng) {
  const A = byDoc[a], B = byDoc[b];
  // « Lequel des deux documents… ? » : propositions dans l'ordre (document 1, document 2, les deux, aucun).
  const fixed = [ok, ...bad].every((x) => WHICH.includes(x));
  const ch = fixed ? { choices: [...WHICH], correct: [WHICH.indexOf(ok)], noShuffle: true } : mix(rng, ok, bad);
  return {
    ...base(A.notion, level, `${a}+${b}`, 'croises'), kind: 'choice', key: `${A.notion}|pair|${a}|${b}|${i}`,
    instr: 'Observe les deux documents, puis réponds.',
    texte: pairHtml(A, B), q: esc(q), qPlain: `${A.titre} + ${B.titre} : ${q}`,
    ...ch, stack: true, choiceMsgs: null, answerHtml: esc(ok), hint: HINT.croises,
    solution: [
      `Je lis la question : ${esc(q)}`,
      'J’observe le document 1, puis le document 2, et je lis les deux légendes.',
      `Je relie les deux documents : ${why}`,
      `Je réponds : <b>${esc(ok)}</b>`,
    ],
  };
}


// ───────────────────────── Remettre dans l'ordre (espaces emboîtés, étapes d'un trajet) ─────────────────────────
function* combos(arr, k, start = 0, acc = []) {
  if (acc.length === k) { yield acc; return; }
  for (let i = start; i < arr.length; i++) yield* combos(arr, k, i + 1, [...acc, arr[i]]);
}

/** items : dans l'ordre attendu. */
export function orderEx(notion, items, level, { tkey, band = null, texte = '', instr, sub, hint, steps, scope, rng }) {
  const shown = shuffle(rng, items);
  if (shown.every((x, i) => x === items[i])) shown.reverse();
  const lab = new Map(shown.map((e, j) => [e, LET[j]]));
  const list = `<ol class="events">${shown.map((e) => `<li><b class="pl" aria-hidden="true">${lab.get(e)}</b><span class="sr-only">${lab.get(e)} : </span><span>${esc(e)}</span></li>`).join('')}</ol>`;
  return {
    ...base(notion, level, tkey, band), kind: 'order', key: `${notion}|ordre|${scope}|${items.join('/')}`, noun: 'éléments',
    instr, texte, q: `${list}<span class="qsub">${sub}</span>`, qPlain: `${instr} ${items.join(', ')}`,
    items: shown.map((e) => lab.get(e)), order: items.map((e) => lab.get(e)), seq: items,
    answerHtml: items.map((e) => `${lab.get(e)} (${esc(e)})`).join(' → '),
    hint, solution: [...steps, `Je réponds : <b>${items.map((e) => lab.get(e)).join(' → ')}</b>`],
  };
}

/** Espaces emboîtés : du plus petit au plus vaste. Niveau 1 : 3 espaces ; niveau 2 : 4 ; niveau 3 : 5 ou plus. */
function emboitesAll(notion, rng) {
  const out = [], seen = new Set();
  G[notion].emboites.forEach((chain, c) => {
    for (const [k, level] of [[3, 1], [4, 2], [5, 3], [6, 3]]) {
      if (k > chain.length) continue;
      let n = 0;
      for (const sub of combos(chain, k)) {
        const id = sub.join('/');
        if (seen.has(id) || (k < chain.length && n++ % 2)) continue;
        seen.add(id);
        out.push(orderEx(notion, sub, level, {
          tkey: `emboites-${notion}`, scope: 'emboites', rng,
          instr: `Range ces ${k} espaces du plus petit au plus vaste.`,
          sub: 'Clique sur les lettres, du plus petit espace au plus vaste.',
          hint: 'Une ville est dans un pays, un pays est dans un continent, un continent est dans le monde.',
          steps: ['Je lis tous les espaces.', 'Je cherche le plus petit : une ville ou une commune.', `Je l’emboîte dans des espaces de plus en plus vastes : ${sub.map(esc).join(' → ')}.`],
        }));
      }
    }
  });
  return out;
}

/** Étapes d'un trajet ou d'un aménagement, lues sur un document (palier « un document »). */
const ETAPES = {
  '00': [['d00-parkings', ['partir de son domicile, en périphérie', 'garer sa voiture au parking relais', 'prendre un bus TCL', 'arriver au centre-ville de Limoges'], 'les étapes pour rejoindre le centre-ville']],
  '01': [['d01-tunnel', ['deux pays séparés par la mer', 'un tunnel ferroviaire sous le fond marin', 'voyageurs, véhicules et marchandises circulent'], 'contrainte → aménagement → conséquence']],
  '02': [['d02-message', ['appareil connecté à Limoges', 'fibres du réseau terrestre (Saint-Hilaire-de-Riez)', 'câble sous-marin Dunant', 'station d’atterrissement de Virginia Beach', 'réseau terrestre puis appareil à New York'], 'le trajet du message']],
};
function etapesAll(notion, rng) {
  const out = [];
  for (const [docId, steps, what] of ETAPES[notion] || []) {
    const d = byDoc[docId];
    const mk = (items, level, scope) => orderEx(notion, items, level, {
      tkey: docId, band: 'un', texte: docHtml(d), scope: `${docId}-${scope}`, rng,
      instr: `Lis le document. Remets dans l’ordre ${what}.`,
      sub: 'Clique sur les lettres dans l’ordre.',
      hint: 'Suis les flèches ou les numéros du document.',
      steps: ['Je lis le document et je repère les flèches ou les numéros.', 'Je cherche la première étape.', `Je suis les flèches : ${items.map(esc).join(' → ')}.`],
    });
    out.push(mk(steps, steps.length >= 5 ? 3 : 2, 'tout'));
    if (steps.length >= 4) out.push(mk(steps.slice(0, 3), 1, 'debut'), mk(steps.slice(-3), 1, 'fin'));
    else out.push(mk(steps, 1, 'tout1'));
  }
  return out;
}

// ───────────────────────── Carte de repérage : « Où ? », « Quel lieu ? », types d'espaces ─────────────────────────
function reperesAll(notion, rng) {
  const g = G[notion], d = byDoc[g.carte.doc], out = [];
  const texte = docHtml(d);
  g.lieux.forEach(([lieu, type, ou], i) => {
    const others = g.lieux.filter((_, j) => j !== i);
    const b1 = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, 2, `reperes-${notion}`), kind: 'choice', key: `${notion}|ou|${i}`,
      instr: 'Où se trouve ce lieu ? Aide-toi de la carte de repérage de la leçon.', q: `Où se trouve <b>${esc(lieu)}</b> ?`, qPlain: `Où se trouve ${lieu} ?`,
      ...mix(rng, ou, b1.map((x) => x[2])), stack: true, choiceMsgs: null, answerHtml: `${esc(lieu)} : ${esc(ou)}`,
      hint: 'Relis la carte de repérage de la leçon : continent, pays, ville, océan.',
      solution: [`Je lis le nom du lieu : ${esc(lieu)}.`, 'Je le retrouve sur la carte de repérage de la leçon.', `${esc(lieu)}, c’est ${esc(type)}.`, `Je réponds : <b>${esc(ou)}</b>`],
    });
    const b2 = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, 3, `reperes-${notion}`), kind: 'choice', key: `${notion}|lieu|${i}`,
      instr: 'Quel lieu correspond à cette description ?', q: `C’est ${esc(ou)}. De quel lieu s’agit-il ?`, qPlain: `Quel lieu : ${ou} ?`,
      ...mix(rng, lieu, b2.map((x) => x[0])), stack: true, choiceMsgs: null, answerHtml: esc(lieu),
      hint: 'Relis la carte de repérage de la leçon.',
      solution: ['Je lis la description.', 'Je cherche sur la carte de repérage le lieu qui correspond.', `${esc(ou)} : c’est ${esc(lieu)}.`, `Je réponds : <b>${esc(lieu)}</b>`],
    });
    const badT = shuffle(rng, TYPES.filter((t) => t !== type)).slice(0, 3);
    out.push({
      ...base(notion, 1, `reperes-${notion}`), kind: 'choice', key: `${notion}|type|${i}`,
      instr: 'Quel type d’espace est-ce ?', q: `<b>${esc(lieu[0].toUpperCase() + lieu.slice(1))}</b>, c’est…`, qPlain: `${lieu} : quel type d’espace ?`,
      ...mix(rng, type, badT), stack: true, choiceMsgs: null, answerHtml: `${esc(lieu)}, c’est ${esc(type)}.`,
      hint: 'Une ville est dans un pays ; un pays est dans un continent ; un océan est une très grande étendue d’eau salée.',
      solution: [`Je lis le nom : ${esc(lieu)}.`, 'Je me rappelle la carte de repérage de la leçon.', `${esc(lieu)} : ${esc(ou)}.`, `Je réponds : <b>${esc(type)}</b>`],
    });
  });
  return out;
}

// ───────────────────────── Vocabulaire, besoins → conséquences, Ici / ailleurs, justifier ─────────────────────────
function assocPairs(notion, list, kind, level, labels, rng) {
  const out = [];
  list.forEach(([k, v], i) => {
    const others = list.filter((_, j) => j !== i);
    if (others.length < 3) return;
    const pickO = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, level[0], `${kind}-${notion}`), kind: 'choice', key: `${notion}|${kind}|kv|${i}`,
      instr: labels.instr, q: labels.kv(k), qPlain: stripTags(labels.kv(k)),
      ...mix(rng, v, pickO.map((x) => x[1])), stack: true, choiceMsgs: null, answerHtml: esc(v),
      hint: labels.hint, solution: [labels.s1, labels.s2, `${esc(k)} → ${esc(v)}`, `Je réponds : <b>${esc(v)}</b>`],
    });
    const pickO2 = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, level[1], `${kind}-${notion}`), kind: 'choice', key: `${notion}|${kind}|vk|${i}`,
      instr: labels.instr, q: labels.vk(v), qPlain: stripTags(labels.vk(v)),
      ...mix(rng, k, pickO2.map((x) => x[0])), stack: true, choiceMsgs: null, answerHtml: esc(k),
      hint: labels.hint, solution: [labels.s1, labels.s2, `${esc(k)} → ${esc(v)}`, `Je réponds : <b>${esc(k)}</b>`],
    });
  });
  return out;
}
const stripTags = (s) => String(s).replace(/<[^>]+>/g, '');

export function knowledgeAll(notion, rng) {
  const g = G[notion];
  return [
    ...assocPairs(notion, g.vocab, 'vocab', [1, 2], {
      instr: 'Vocabulaire de la leçon.', kv: (k) => `Que signifie <b>${esc(k)}</b> ?`, vk: (v) => `Quel mot correspond à cette définition ? <i>${esc(v)}</i>`,
      hint: 'Relis « Les notions clés » et « Le vocabulaire à connaître » dans la leçon.', s1: 'Je lis le mot ou la définition.', s2: 'Je retrouve le mot dans le vocabulaire de la leçon.',
    }, rng),
    ...assocPairs(notion, g.sens, 'sens', [2, 3], {
      instr: 'Relie le besoin ou la contrainte à sa conséquence.', kv: (k) => `${esc(k)} <b>Quelle conséquence ou quelle solution ?</b>`, vk: (v) => `${esc(v)} <b>Pour répondre à quel besoin ou à quelle contrainte ?</b>`,
      hint: 'Relis « Pourquoi et avec quelles conséquences ? » dans la leçon : besoins ou contraintes → aménagements → conséquences.', s1: 'Je lis la phrase.', s2: 'Je relie la cause et la conséquence, grâce à la leçon.',
    }, rng),
    ...assocPairs(notion, g.ici.map(([t, ex, txt]) => [ex ? `${t} (${ex})` : t, txt]), 'ici', [2, 3], {
      instr: 'Ici / ailleurs : les territoires et les mobilités.', kv: (k) => `<b>${esc(k)}</b> : que se passe-t-il dans ce territoire ?`, vk: (v) => `Dans quel territoire ? <i>${esc(v)}</i>`,
      hint: 'Relis le tableau « Ici / ailleurs » de la leçon.', s1: 'Je lis la question.', s2: 'Je retrouve le territoire dans le tableau « Ici / ailleurs » de la leçon.',
    }, rng),
    ...g.justif.map(([level, q, ok, bad, why], i) => ({
      ...base(notion, level, `justif-${notion}`), kind: 'choice', key: `${notion}|justif|${i}`,
      instr: 'J’explique et je justifie.', q: esc(q), qPlain: q,
      ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
      hint: 'Une bonne justification s’appuie sur un fait précis de la leçon ou du document.',
      solution: [`Je lis la question : ${esc(q)}`, 'Je cherche dans la leçon un fait précis qui répond.', `Je vérifie : ${why}`, `Je réponds : <b>${esc(ok)}</b>`],
    })),
  ];
}

// ───────────────────────── Tous les exercices d'une notion ─────────────────────────
export function notionAll(notion, rng) {
  const docs = DOCS.filter((d) => d.notion === notion), out = [];
  for (const d of docs) {
    d.q.forEach((x, i) => out.push(docQuestion(d, x, i, rng)));
    out.push(...msiAll(d, rng));
  }
  PAIRS.forEach((p, i) => { if (byDoc[p[1]].notion === notion) out.push(pairQuestion(p, i, rng)); });
  out.push(...etapesAll(notion, rng), ...reperesAll(notion, rng), ...emboitesAll(notion, rng), ...knowledgeAll(notion, rng));
  return out;
}

/** Exemple guidé : présenter un document (nature, sujet, date, source). steps : les 4 étapes dites à voix haute. */
export function danssModel(docId, rng, steps) {
  const d = byDoc[docId];
  const ok = `${d.nature}${d.date ? ` (${d.date})` : ''}${d.auteur ? `, source : ${d.auteur}` : ''} : ${d.sujet}`;
  const bad = [
    'une photographie de 1914 : des soldats dans une tranchée',
    'une carte de 1957 : les pays de l’Europe',
    'un texte de loi de 1882 : l’école obligatoire',
  ];
  return {
    ...base(d.notion, 1, d.id, 'un'), kind: 'choice', key: `${d.notion}|model`,
    instr: 'Je présente le document : sa nature, sa date, sa source et son sujet.',
    texte: docHtml(d), q: 'Quelle présentation est juste ?', qPlain: `${d.titre} : présentation`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok), hint: HINT.un,
    solution: steps,
  };
}
