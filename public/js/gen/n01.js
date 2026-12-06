// Notion 01 — Se déplacer dans le monde et développement durable.
// Documents : planisphère Paris – New York, cartes pour situer Tokyo, tunnel sous la Manche,
// graphique des émissions de gaz à effet de serre (ADEME), carte des liaisons aériennes (OpenFlights 2014).
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './geo.js';

export const all = () => notionAll('01', createRng(1994));

/** Exemple guidé : présenter le graphique de l'ADEME. */
export const model = () => danssModel('d01-co2', createRng(4), [
  '<b>Nature</b> : des barres de longueurs différentes → c’est un <b>graphique</b>.',
  '<b>Sujet</b> : je lis le titre → les <b>émissions de gaz à effet de serre</b> de l’avion, de la voiture et du TGV pour <b>un même voyage</b> (aller-retour de 1 000 km, deux personnes).',
  '<b>Date et source</b> : je lis sous le graphique → <b>ADEME</b>, données consultées en <b>2026</b>.',
  '<b>Ce qu’il permet de comprendre</b> : la barre du TGV est minuscule (5,8 kg) → <b>le train pollue beaucoup moins</b> que la voiture (218 kg) et l’avion (518 kg).',
]);
