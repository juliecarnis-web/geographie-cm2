// Notion 00 — Se déplacer au quotidien.
// Documents : plan du centre de Limoges, cartes à différentes échelles, photographie de la gare de Limoges-Bénédictins,
// parkings relais de Limoges Métropole, graphique des moyens de transport pour aller travailler (Insee 2023).
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './geo.js';

export const all = () => notionAll('00', createRng(2023));

/** Exemple guidé : présenter le graphique de l'Insee (méthode « Présenter un document » du mémo). */
export const model = () => danssModel('d00-travail', createRng(9), [
  '<b>Nature</b> : je regarde la forme du document → des barres de hauteurs différentes : c’est un <b>graphique</b>.',
  '<b>Sujet et espace</b> : je lis le titre → la part des moyens de transport utilisés <b>pour aller travailler</b>, dans la <b>commune de Limoges</b>.',
  '<b>Date et source</b> : je lis en haut à droite et en bas → données de <b>2023</b>, source : <b>l’Insee</b>.',
  '<b>Ce qu’il permet de comprendre</b> : la barre la plus haute est celle de la voiture (69,2 %) → <b>la voiture est le principal moyen de transport</b> pour aller travailler à Limoges.',
]);
