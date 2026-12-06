// Notion 03 — Mieux habiter.
// Documents : plan des Portes-Ferrées (Limoges), territoires emboîtés, image de synthèse du parc urbain,
// schéma de la rue réaménagée, infographie « 5 preuves », mémo « Réduire – Trier – Composter » (Limoges Métropole).
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './geo.js';

export const all = () => notionAll('03', createRng(2026));

/** Exemple guidé : présenter le mémo de Limoges Métropole. */
export const model = () => danssModel('d03-dechets', createRng(3), [
  '<b>Nature</b> : je lis le bandeau « Document » en bas → c’est un <b>mémo d’information</b>.',
  '<b>Sujet</b> : le titre « Réduire – Trier – Composter » et l’encadré « Des solutions avant de jeter » → <b>réduire ses déchets</b>.',
  '<b>Date, auteur et territoire</b> : → <b>2026</b>, <b>Limoges Métropole</b>, pour le territoire de Limoges Métropole.',
  '<b>Ce qu’il permet de comprendre</b> : réemploi, broyage, déchèteries, tri → <b>mieux habiter, c’est aussi réduire ses déchets</b> pour préserver les ressources.',
]);
