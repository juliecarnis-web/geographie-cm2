// Ressources complémentaires du manuel de l'enseignante (liens du PDF « C3-CM2-MANUEL-GEO », 27 liens relevés page par page).
// Chaque page d'exercice du manuel porte un lien posé sur son document ; la première page de chaque chapitre porte aussi
// une vidéo d'ouverture (YouTube). La page de l'exercice 03 (parkings relais) n'a pas de lien.
// Lumni et YouTube n'ont pas pu être consultés depuis l'outil de Claude (accès refusé) : les titres sont tirés des adresses (voir README).
// Champs : notion, doc (document de l'appli rattaché, ou null), ex (n° d'exercice du manuel), type, titre, source, url,
//          eleve : true = aussi affiché dans la leçon (« Pour aller plus loin ») ; false = mode En classe seulement (l'enseignante choisit).

export const TYPES = {
  video: { ico: '🎬', label: 'Vidéo' },
  jeu: { ico: '🎲', label: 'Jeu' },
  article: { ico: '📄', label: 'Article' },
  dossier: { ico: '🗂', label: 'Dossier' },
};

const L = (notion, ex, doc, type, titre, url, eleve = true) => ({ notion, ex, doc, type, titre, source: /youtu/.test(url) ? 'YouTube' : 'Lumni', url: url.replace(/^http:/, 'https:'), eleve });
const YT = 'Vidéo d’ouverture du chapitre';

export const RESSOURCES = [
  // 00 · Se déplacer au quotidien
  L('00', '00', null, 'video', YT, 'https://youtu.be/nj-gJZfZ3ME'),
  L('00', '00', 'd00-plan', 'video', 'Comment se déplacer sans polluer ?', 'http://www.lumni.fr/video/comment-se-deplacer-sans-polluer'),
  L('00', '01', 'd00-echelles', 'video', 'Comment lire et analyser une carte ?', 'http://www.lumni.fr/video/comment-lire-et-analyser-une-carte'),
  L('00', '02', 'd00-gare', 'video', 'Les transports en commun', 'http://www.lumni.fr/video/les-transports-en-commun'),
  L('00', '04', 'd00-travail', 'video', 'Les mobilités douces', 'http://www.lumni.fr/video/les-mobilites-douces'),
  L('00', '05', 'd00-tcl', 'jeu', 'Les transports (jeu)', 'http://www.lumni.fr/jeu/les-transports'),
  // 01 · Se déplacer dans le monde et développement durable
  L('01', '10', null, 'video', YT, 'https://youtu.be/t2O-h_Q2TSY'),
  L('01', '10', 'd01-trajet', 'video', 'Le voyage', 'http://www.lumni.fr/video/le-voyage-1'),
  L('01', '11', 'd01-tokyo', 'article', 'Tokyo, ville verte', 'http://www.lumni.fr/article/tokyo-ville-verte'),
  L('01', '12', 'd01-gare-tokyo', 'video', 'Les villes dans la mondialisation : une croissance inégale', 'http://www.lumni.fr/video/les-villes-dans-la-mondialisation-une-croissance-inegale', false),
  L('01', '13', 'd01-tunnel', 'video', 'Le tunnel sous la Manche', 'http://www.lumni.fr/video/le-tunnel-sous-la-manche-1'),
  // 02 · Un monde connecté
  L('02', '20', null, 'video', YT, 'https://youtu.be/b7Jx4m610GY'),
  L('02', '20', 'd02-poles', 'video', 'Comment ça marche, Internet ? (1 jour, 1 question)', 'http://www.lumni.fr/video/comment-ca-marche-internet-1-jour-1-question'),
  L('02', '21', 'd02-marseille', 'video', 'Géopolitique des câbles sous-marins', 'http://www.lumni.fr/video/geopolitique-des-cables-sous-marins', false),
  L('02', '22', 'd02-datacentre', 'video', 'Les écrans, pourquoi ça pollue ?', 'http://www.lumni.fr/video/les-ecrans-pourquoi-ca-pollue'),
  L('02', '23', 'd02-message', 'video', 'Le courrier', 'http://www.lumni.fr/video/le-courrier'),
  L('02', '24', 'd02-internet', 'video', 'Médiatropismes : géopolitique de l’Internet', 'http://www.lumni.fr/video/mediatropismes-geopolitique-de-l-internet', false),
  L('02', '25', 'd02-cables', 'video', 'L’information mondialisée : naissance et extension d’Internet', 'http://www.lumni.fr/video/linformation-mondialisee-naissance-et-extension-dinternet', false),
  // 03 · Mieux habiter
  L('03', '30', null, 'video', YT, 'https://youtu.be/lNpGvYJxOcY'),
  L('03', '30', 'd03-plan', 'video', 'Comment lire et analyser une carte ?', 'http://www.lumni.fr/video/comment-lire-et-analyser-une-carte'),
  L('03', '31', 'd03-emboites', 'video', 'La France, un territoire sous influence urbaine', 'http://www.lumni.fr/video/la-france-un-territoire-sous-influence-urbaine', false),
  L('03', '32', 'd03-parc', 'video', 'Les écoquartiers', 'http://www.lumni.fr/video/les-ecoquartiers'),
  L('03', '33', 'd03-rue', 'video', 'Urbanisme : plus belle la ville', 'http://www.lumni.fr/video/urbanisme-plus-belle-la-ville'),
  L('03', '34', 'd03-preuves', 'video', 'Les grandes villes face aux canicules', 'http://www.lumni.fr/video/les-grandes-villes-face-aux-canicules'),
  L('03', '35', 'd03-dechets', 'dossier', 'Les déchets (dossier)', 'http://www.lumni.fr/dossier/les-dechets'),
];
// Liens du manuel repris une seule fois (doublons) : « Le voyage » (ex. 10 et 14), « Les villes dans la mondialisation » (ex. 12 et 15)
// et « Comment lire et analyser une carte » (ex. 01 et 30, gardé dans les deux notions).

/** Ressources d'une notion, celles du document affiché en premier. */
export function ressourcesOf(notion, docIds = []) {
  const list = RESSOURCES.filter((r) => r.notion === notion);
  const here = list.filter((r) => r.doc && docIds.includes(r.doc));
  return { here, other: list.filter((r) => !here.includes(r)) };
}
