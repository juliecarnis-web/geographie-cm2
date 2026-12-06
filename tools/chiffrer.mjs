#!/usr/bin/env node
// Chiffre le contenu de l'espace enseignant avec VOTRE mot de passe.
//   npm run chiffrer            (le mot de passe est demandé deux fois, sans s'afficher)
// Entrée  : prive/exercices.mjs, prive/img/*.jpg, prive/manuel.pdf, prive/bex.pdf + bex-lignes.pdf + bex.json   (dossier ignoré par git, jamais publié)
// Sortie  : public/prof/cle.json, exos.bin, manuel.bin, bex.bin, bex-lignes.bin   (illisibles sans le mot de passe)
// Pour changer de mot de passe : relancez simplement la commande, puis git add / commit / push.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { webcrypto as crypto } from 'node:crypto';
import readline from 'node:readline';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PRIV = join(ROOT, 'prive'), OUT = join(ROOT, 'public/prof');
const ITER = 310000;

// Saisie VISIBLE : sur votre ordinateur, vous voyez exactement ce qui est enregistré (un caractère perdu par le
// terminal — touche morte ^ ¨, touche Option… — se voit tout de suite). Tapez « clear » ensuite pour effacer l'écran.
function ask(q) {
  return new Promise((res) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl.question(q, (a) => { rl.close(); res(a); });
  });
}
const count = (s) => [...s].length;

let pw = process.env.MDP;
if (!pw) {
  console.log('Le mot de passe s’affiche en clair pendant la frappe, pour que vous puissiez le vérifier.');
  pw = await ask('Nouveau mot de passe de l’espace enseignant : ');
  if (pw !== pw.trim()) { pw = pw.trim(); console.log('(Espaces au début ou à la fin retirées.)'); }
  console.log(`\nMot de passe enregistré : « ${pw} »  (${count(pw)} caractères)`);
  const ok = (await ask('Est-ce exactement le mot de passe voulu ? (o/n) : ')).trim().toLowerCase();
  if (!['o', 'oui', 'y', 'yes'].includes(ok)) { console.error('✗ Rien n’a été modifié. Relancez « npm run chiffrer ».'); process.exit(1); }
}
if (!pw || pw.length < 10) { console.error('✗ Choisissez un mot de passe d’au moins 10 caractères (une phrase courte, par exemple).'); process.exit(1); }

const salt = crypto.getRandomValues(new Uint8Array(16));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITER }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
async function seal(bytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return out;
}
const b64 = (u8) => Buffer.from(u8).toString('base64');

// Exercices : les images privées sont incluses dans le fichier chiffré.
const { EXERCICES, SF } = await import(pathToFileURL(join(PRIV, 'exercices.mjs')).href + `?t=${Date.now()}`);
const exos = EXERCICES.map((e) => ({ ...e, docs: e.docs.map((d) => (d.img ? { ...d, img: `data:image/jpeg;base64,${readFileSync(join(PRIV, 'img', d.img)).toString('base64')}` } : d)) }));
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'exos.bin'), await seal(new TextEncoder().encode(JSON.stringify({ SF, EXERCICES: exos }))));
let manuel = false;
if (existsSync(join(PRIV, 'manuel.pdf'))) { writeFileSync(join(OUT, 'manuel.bin'), await seal(readFileSync(join(PRIV, 'manuel.pdf')))); manuel = true; }
// BEX : PDF tout faits (tools/bex-pdf.py), une feuille A4 paysage par page, 2 pages par exercice.
let bex = null;
const BEXF = ['bex.pdf', 'bex-lignes.pdf'].map((f) => join(PRIV, f));
if (BEXF.every(existsSync) && existsSync(join(PRIV, 'bex.json'))) {
  const info = JSON.parse(readFileSync(join(PRIV, 'bex.json'), 'utf8'));
  const nums = EXERCICES.map((e) => e.n);
  const manque = nums.filter((n) => !info.ordre.includes(n));
  const vieux = statSync(join(PRIV, 'exercices.mjs')).mtimeMs > Math.min(...BEXF.map((f) => statSync(f).mtimeMs)) + 1000;
  if (manque.length) console.log(`⚠ Les PDF des BEX n’ont pas les exercices ${manque.join(', ')} : ils seront absents du PDF.`);
  if (vieux) console.log('⚠ prive/exercices.mjs a été modifié après la fabrication des PDF des BEX : leurs corrections peuvent être anciennes (relancer tools/bex-pdf.py).');
  writeFileSync(join(OUT, 'bex.bin'), await seal(readFileSync(BEXF[0])));
  writeFileSync(join(OUT, 'bex-lignes.bin'), await seal(readFileSync(BEXF[1])));
  bex = info.ordre;
} else {
  console.log('⚠ Pas de PDF des BEX dans prive/ (bex.pdf, bex-lignes.pdf, bex.json) : l’espace enseignant proposera seulement l’impression du navigateur.');
  for (const f of ['bex.bin', 'bex-lignes.bin']) rmSync(join(OUT, f), { force: true });
}
writeFileSync(join(OUT, 'cle.json'), JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), check: b64(await seal(new TextEncoder().encode('geographie-cm2'))), manuel, bex, n: exos.length }, null, 1));
// Contrôle : on rouvre ce qui vient d'être écrit avec le mot de passe saisi.
const m = JSON.parse(readFileSync(join(OUT, 'cle.json'), 'utf8'));
const base2 = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
const key2 = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(m.salt, 'base64'), iterations: m.iter }, base2, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
const chk = Buffer.from(m.check, 'base64');
await crypto.subtle.decrypt({ name: 'AES-GCM', iv: chk.subarray(0, 12) }, key2, chk.subarray(12));
console.log(`✓ Espace enseignant chiffré : ${exos.length} exercices${manuel ? ' + le manuel complet' : ''}${bex ? ` + les PDF des BEX (${bex.length} exercices)` : ''} → public/prof/`);
console.log(`✓ Contrôle réussi : ce mot de passe (${count(pw)} caractères) ouvre bien l’espace enseignant.`);
console.log('  Notez-le maintenant dans un endroit sûr, puis tapez « clear » pour effacer l’écran.');
console.log('  Prochaine étape : git add . && git commit -m "Nouveau mot de passe" && git push');
