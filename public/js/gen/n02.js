// Notion 02 — Un monde connecté.
// Documents : planisphère des grands pôles connectés, cartes pour situer Marseille, trajet d'un message de Limoges à New York,
// graphique de l'accès à Internet dans cinq pays (UIT 2024), carte des câbles sous-marins (TeleGeography 2026).
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './geo.js';

export const all = () => notionAll('02', createRng(2024));

/** Exemple guidé : présenter la carte des câbles sous-marins. */
export const model = () => danssModel('d02-cables', createRng(2), [
  '<b>Nature</b> : une carte du monde avec une légende → c’est une <b>carte</b>.',
  '<b>Sujet et espace</b> : je lis le titre → <b>les câbles sous-marins qui connectent le monde</b> ; l’espace représenté est le monde entier.',
  '<b>Date et source</b> : sous le titre et en bas → situation en <b>2026</b>, source : <b>TeleGeography</b>.',
  '<b>Ce qu’il permet de comprendre</b> : les lignes orange relient les côtes de tous les continents habités → <b>des câbles posés au fond des océans font circuler les données</b> d’un continent à l’autre.',
]);
