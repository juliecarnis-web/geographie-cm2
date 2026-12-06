// Contenus pédagogiques : leçon (« Je retiens »), méthode en 4 étapes.
// Sources : mémos de la classe (Géographie CM2) et mémo « Mes 5 savoir-faire » (bandes dans assets/slides/sf-1.jpg … sf-6.jpg).
// « Je retiens » : repris des mémos (« En bref », « Je retiens l'essentiel »), avec les corrections listées dans le README — À VALIDER.
// Une notion sans contenu est affichée « Bientôt » (ready: false).
import { G } from './geo.js';
import { DOCS, byDoc } from './docs.js';
import { imgSrc, lecSrc } from '../lib.js';
import { RESSOURCES } from './ressources.js';

// Progression de la classe (00 à 03).
const PROG = [
  ['00', 'Se déplacer au quotidien', 'Se déplacer au quotidien'],
  ['01', 'Se déplacer dans le monde et développement durable', 'Se déplacer dans le monde'],
  ['02', 'Un monde connecté', 'Un monde connecté'],
  ['03', 'Mieux habiter', 'Mieux habiter'],
];

const SFIMG = { 1: [961, 122], 2: [961, 123], 3: [961, 144], 4: [961, 134], 5: [961, 125], 6: [961, 151] };
const slide = (k, alt) => ({ t: 'html', html: `<figure class="slide"><img src="assets/slides/sf-${k}.jpg" alt="${alt}" loading="lazy" width="${SFIMG[k][0]}" height="${SFIMG[k][1]}"></figure>` });
const q = (s) => String(s).replace(/"/g, '&quot;');

/** Carte de repérage de la leçon (remplace la frise de l'histoire) : la carte en grand + « Où ? » pour chaque lieu. */
const reperage = (id) => {
  const g = G[id], d = byDoc[g.carte.doc];
  return { t: 'html', html: `<div class="hreperes"><p class="hf-title">${g.carte.titre}</p>
    <figure class="doc"><img src="${imgSrc(d.id)}" alt="${q(d.alt)}" loading="lazy"><figcaption>${d.legende}</figcaption></figure>
    <ul>${g.lieux.map(([l, t, o]) => `<li><b>${l[0].toUpperCase() + l.slice(1)}</b> <span class="rtype">${t}</span><span>${o}</span></li>`).join('')}</ul>
    <p class="remb"><b>Du plus petit au plus vaste :</b> ${g.emboites.map((c) => c.join(' → ')).join(' ; ')}</p></div>` };
};
/** Le vocabulaire à connaître, avec les pictogrammes du mémo. */
const vocab = (id) => ({ t: 'html', html: `<div class="hpersos hvocab"><p class="hf-title">Le vocabulaire à connaître et employer</p><ul>${G[id].vocab.map(([m, d], k) => `<li>${G[id].ico[k] ? `<img src="${lecSrc(G[id].ico[k])}" alt="" loading="lazy">` : ''}<b>${m[0].toUpperCase() + m.slice(1)}</b><span>${d}</span></li>`).join('')}</ul></div>` });
/** « Le savais-tu ? » */
const savais = (id) => ({ t: 'html', html: `<div class="hsavais"><img src="${lecSrc(G[id].savais[0])}" alt="" loading="lazy"><div><p class="hf-title">Le savais-tu ?</p><p>${G[id].savais[1]}</p></div></div>` });
/** Les documents étudiés de la notion, en vignettes. */
const docs = (id) => ({ t: 'html', html: `<div class="hdocs"><p class="hf-title">Les documents de la leçon</p><ul>${DOCS.filter((d) => d.notion === id).map((d) => `<li><img src="${imgSrc(d.id)}" alt="${q(d.alt)}" loading="lazy"><span>${d.titre}</span></li>`).join('')}</ul></div>` });
/** Tableau « Ici / ailleurs » (mémo, partie 4), avec les photographies du mémo. */
const ici = (id) => ({ t: 'html', html: `<div class="hpersos hici"><p class="hf-title">Ici / ailleurs : les territoires et les mobilités</p><ul>${G[id].ici.map(([t, ex, txt, img]) => `<li><img src="${lecSrc(img)}" alt="${q(t)}" loading="lazy"><b>${t}</b>${ex ? `<i>Ex. : ${ex}</i>` : ''}<span>${txt}</span></li>`).join('')}</ul></div>` });
/** Tableau « Pourquoi et avec quelles conséquences ? » (mémo, partie 5). */
const pourquoi = (id) => ({ t: 'html', html: `<table class="table hchange"><caption>Pourquoi et avec quelles conséquences ?</caption><thead><tr><th>Causes : des besoins et des contraintes</th><th>Conséquences : des solutions et des impacts</th></tr></thead><tbody>${G[id].sens.map(([x, y]) => `<tr><td>${x}</td><td>→ ${y}</td></tr>`).join('')}</tbody></table>` });
/** Vignette d'un document à côté d'un point de la leçon. */
const th = (docId) => `<img class="pt-thumb" src="${imgSrc(docId)}" alt="${q(byDoc[docId].titre)}" loading="lazy">`;

/** Ma méthode : les 4 cartes savoir-faire (mémo « Mes 5 savoir-faire », exemples tirés de la notion). */
const methode = (ex) => [
  { title: 'Je localise et je situe', text: `J’observe le document, j’utilise la <b>légende</b> et les <b>points cardinaux</b> (le nord est en haut). Je nomme le lieu précisément, puis je le replace dans des espaces de plus en plus vastes : commune → région → pays → continent → monde. <i>${ex[0]}</i>`, viz: [slide(1, 'Savoir-faire 1 : localiser.'), slide(2, 'Savoir-faire 2 : situer.')] },
  { title: 'Je décris', text: `Je repère la <b>nature</b> et le <b>sujet</b> du document. J’observe l’ensemble, puis je classe les détails avec des mots précis. Pour un paysage : <b>premier plan → second plan → arrière-plan</b>. Je décris ce que je vois, sans encore l’expliquer. <i>${ex[1]}</i>`, viz: [slide(3, 'Savoir-faire 3 : décrire.')] },
  { title: 'J’explique et je justifie', text: `Je repère le besoin ou la contrainte, les aménagements et leurs effets : <b>besoins ou contraintes → aménagements → conséquences</b>. J’utilise <i>parce que, donc, cela permet</i>. Pour justifier, je choisis une <b>preuve dans le document</b> : « J’affirme que… Le document montre que… Cela prouve que… » <i>${ex[2]}</i>`, viz: [slide(4, 'Savoir-faire 4 : expliquer.'), slide(5, 'Savoir-faire 5 : justifier.')] },
  { title: 'Je présente un document', text: `J’indique les informations disponibles : sa <b>nature</b>, son <b>sujet</b>, sa <b>date</b>, son <b>auteur ou sa source</b>, l’<b>espace concerné</b>. Puis je précise ce qu’il permet de comprendre. Si une information manque, je ne l’invente pas. <i>${ex[3]}</i>`, viz: [slide(6, 'Présenter un document.')] },
];

const CONTENT = {
  // ───────────────────────── 00
  '00': {
    retiens: {
      points: [
        `${th('d00-gare')}Chaque jour, les personnes se déplacent pour aller à l’école, au travail, faire des courses ou se divertir.`,
        `Les déplacements peuvent se faire <b>à pied</b>, <b>à vélo</b>, <b>en bus</b>, <b>en voiture</b>, <b>en train</b>… Ils dépendent de l’endroit où l’on habite et des <b>réseaux de transport</b> disponibles.`,
        `${th('d00-parkings')}Les <b>transports en commun</b> permettent de déplacer beaucoup de personnes en même temps.`,
        `${th('d00-travail')}Aujourd’hui, il est important de se déplacer de manière plus <b>écologique</b> pour protéger notre planète : <b>mobilités douces</b> (marche, vélo), transports en commun, <b>covoiturage</b>.`,
      ],
      idea: `Se déplacer chaque jour répond à des besoins. Nos choix de transport et d’aménagement doivent être adaptés et respectueux des territoires et de l’environnement.`,
      top: [reperage('00')],
      viz: [vocab('00'), ici('00'), pourquoi('00'), savais('00'), docs('00')],
      traps: [
        `Ne confonds pas un <b>moyen de transport</b> (le bus, le vélo) et une <b>infrastructure</b> (la route, la piste cyclable, la voie ferrée).`,
        `Ne confonds pas <b>mobilité douce</b> (marche, vélo : pas de pollution) et <b>transport en commun</b> (bus, tram, métro : plusieurs personnes à la fois).`,
        `Sur un plan, le <b>nord est en haut</b> : à gauche c’est l’ouest, à droite c’est l’est.`,
        `Du plus petit au plus vaste : <b>commune → département → région → pays → continent</b>. Limoges est une commune, la Haute-Vienne un département.`,
      ],
    },
    procedure: methode([
      'Limoges est une commune de la Haute-Vienne, en Nouvelle-Aquitaine, en France, en Europe.',
      'Au premier plan, un cycliste roule sur une piste cyclable ; à l’arrière-plan, on voit la gare de Limoges-Bénédictins.',
      'Circuler en voiture dans le centre-ville est difficile, donc on a aménagé des parkings relais : cela permet de finir son trajet en bus.',
      'Ce document est un graphique de l’Insee (2023) sur les moyens de transport utilisés pour aller travailler à Limoges.',
    ]),
  },
  // ───────────────────────── 01
  '01': {
    retiens: {
      points: [
        `${th('d01-trajet')}Les habitants du monde se déplacent pour de nombreuses raisons : travail, études, loisirs, visites, échanges…`,
        `Pour les <b>longues distances</b>, on utilise surtout l’<b>avion</b>, le <b>train</b>, le <b>bateau</b> et la <b>voiture</b>. Les grandes villes et les régions sont reliées par d’importants <b>réseaux de transport</b>.`,
        `${th('d01-tunnel')}Les possibilités de se déplacer sont très différentes d’un territoire à l’autre. On aménage des <b>infrastructures</b> pour franchir les obstacles : ponts, tunnels, ports, aéroports.`,
        `${th('d01-co2')}Les transports ont des impacts sur l’environnement, mais des solutions existent pour les réduire. Le <b>développement durable</b> cherche à répondre aux besoins des habitants tout en protégeant la planète et en assurant l’équité entre tous.`,
      ],
      idea: `Les habitants du monde se déplacent pour répondre à leurs besoins et relier les lieux. Choisir des moyens de transport et des aménagements durables, c’est construire un avenir meilleur pour tous.`,
      top: [reperage('01')],
      viz: [vocab('01'), ici('01'), pourquoi('01'), savais('01'), docs('01')],
      traps: [
        `Un <b>pôle d’échanges</b> est un lieu (gare, aéroport, port) ; un <b>réseau de transport</b> est un ensemble de voies et de lignes qui relient des lieux.`,
        `Le plus rapide n’est pas le plus durable : l’<b>avion</b> va vite mais émet beaucoup plus de gaz à effet de serre que le <b>train</b>.`,
        `New York est à l’<b>ouest</b> de Paris : pour y aller, on traverse l’océan <b>Atlantique</b>, pas le Pacifique.`,
        `Tous les habitants du monde ne peuvent pas se déplacer aussi facilement : cela dépend des équipements, des distances et des moyens financiers.`,
      ],
    },
    procedure: methode([
      'Tokyo est une ville du Japon, à l’est de l’Asie, au bord de l’océan Pacifique : Tokyo → Japon → Asie → monde.',
      'La carte des liaisons aériennes montre beaucoup de lignes en Europe, en Amérique du Nord et en Asie de l’Est, beaucoup moins en Afrique.',
      'La Manche sépare la France et le Royaume-Uni, donc on a creusé un tunnel ferroviaire : cela permet aux trains de circuler entre les deux pays.',
      'Ce document est un graphique de l’ADEME qui compare les émissions de l’avion, de la voiture et du TGV pour un même voyage.',
    ]),
  },
  // ───────────────────────── 02
  '02': {
    retiens: {
      points: [
        `${th('d02-poles')}<b>Internet</b> relie les habitants et les territoires de la planète.`,
        `${th('d02-message')}Les <b>données</b> voyagent grâce à des équipements : <b>câbles sous-marins</b>, <b>satellites</b>, <b>antennes</b> et <b>centres de données</b>.`,
        `${th('d02-cables')}La majorité des échanges passe par quelques grands axes et de grands <b>pôles d’échanges</b>.`,
        `${th('d02-internet')}Les réseaux sont très développés dans certaines régions et plus faibles dans d’autres : c’est la <b>fracture numérique</b>.`,
        `Les réseaux numériques facilitent notre quotidien, mais leur fonctionnement nécessite de l’<b>énergie</b> et des <b>ressources</b>.`,
      ],
      idea: `Internet relie les habitants et les territoires du monde grâce à des réseaux et des équipements. Son fonctionnement améliore notre quotidien mais crée aussi des inégalités et des impacts sur l’environnement.`,
      top: [reperage('02')],
      viz: [vocab('02'), ici('02'), pourquoi('02'), savais('02'), docs('02')],
      traps: [
        `Internet ne passe pas seulement par des satellites : des <b>câbles</b>, posés sous la terre et au fond des océans, transportent aussi les données.`,
        `Ne confonds pas <b>Internet</b> (le réseau mondial) et un <b>centre de données</b> (un bâtiment rempli d’ordinateurs).`,
        `La <b>fracture numérique</b> n’est pas une panne : c’est une <b>inégalité d’accès</b> au numérique entre les personnes ou les territoires.`,
        `Le numérique n’est pas « sans impact » : il consomme de l’<b>énergie</b> et des <b>ressources</b>.`,
      ],
    },
    procedure: methode([
      'Marseille est une ville du sud-est de la France, au bord de la mer Méditerranée : Marseille → Provence-Alpes-Côte d’Azur → France → Europe → monde.',
      'Sur la carte des câbles, de nombreuses lignes orange traversent l’océan Atlantique entre l’Amérique du Nord et l’Europe.',
      'L’océan Atlantique sépare la France des États-Unis, donc le message passe par le câble sous-marin Dunant : cela permet de communiquer très vite.',
      'Ce document est une carte de TeleGeography (2026) qui montre les grands câbles sous-marins reliant les continents.',
    ]),
  },
  // ───────────────────────── 03
  '03': {
    retiens: {
      points: [
        `${th('d03-plan')}Mieux habiter consiste à améliorer le <b>cadre de vie</b> tout en protégeant l’environnement. Les habitants ont besoin de <b>logements</b>, de <b>transports</b>, de <b>services</b> et d’<b>espaces de loisirs</b>.`,
        `${th('d03-rue')}Les <b>aménagements</b> peuvent favoriser les <b>transports collectifs</b>, la <b>marche</b> et le <b>vélo</b>.`,
        `${th('d03-parc')}Les <b>espaces verts</b> rafraîchissent la ville, accueillent des êtres vivants et améliorent le cadre de vie.`,
        `${th('d03-dechets')}<b>Réduire</b>, <b>trier</b>, <b>réutiliser</b> et <b>recycler</b> les déchets permet de préserver les ressources.`,
        `${th('d03-preuves')}Les <b>écoquartiers</b> regroupent logements, services, espaces verts et déplacements moins polluants. Les habitants, les entreprises et les collectivités participent à l’amélioration du territoire.`,
      ],
      idea: `Mieux habiter, c’est aménager les territoires pour répondre aux besoins de tous les habitants aujourd’hui, tout en protégeant l’environnement pour demain.`,
      top: [reperage('03')],
      viz: [vocab('03'), ici('03'), pourquoi('03'), savais('03'), docs('03')],
      traps: [
        `<b>Habiter</b>, ce n’est pas seulement se loger : c’est aussi se déplacer et pratiquer des activités dans un lieu.`,
        `Ne confonds pas le <b>réemploi</b> (donner une seconde vie à un objet) et le <b>recyclage</b> (transformer les déchets pour fabriquer de nouveaux objets).`,
        `Un <b>écoquartier</b> n’est pas un grand parc sans logements : il réunit logements, services, espaces verts et mobilités douces.`,
        `Une <b>image de synthèse</b> n’est pas une photographie : elle montre un projet tel qu’il est imaginé, avant sa réalisation.`,
      ],
    },
    procedure: methode([
      'Le quartier des Portes-Ferrées se situe à Limoges, au sud du centre-ville, près de la Vienne : Portes-Ferrées → Limoges → Haute-Vienne → Nouvelle-Aquitaine → France.',
      'Au premier plan, des habitants jardinent ; au centre, un chemin traverse le parc ; à l’arrière-plan, on voit les bâtiments du quartier.',
      'Les piétons et les cyclistes doivent être protégés, donc la voie est limitée à 20 km/h : cela permet de se déplacer plus sûrement.',
      'Ce document est un mémo d’information de Limoges Métropole (2026) qui propose de réduire, trier et composter ses déchets.',
    ]),
  },
};

// « Pour aller plus loin » : les liens du manuel adaptés aux élèves (les autres restent dans le mode En classe).
for (const [id, c] of Object.entries(CONTENT)) c.retiens.liens = RESSOURCES.filter((r) => r.notion === id && r.eleve);

export const NOTIONS = PROG.map(([id, title, short]) => ({ id, n: id, title, short, ready: !!CONTENT[id], ...CONTENT[id] }));
export const READY = NOTIONS.filter((n) => n.ready);
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
