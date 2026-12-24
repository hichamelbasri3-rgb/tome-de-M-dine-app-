// Non-régression de la revérification du 24 décembre 2026 (angle A) : perte de progression,
// réglages corrompus, copies de secours, lettres muettes, erreurs de chargement.
// app.js est exécuté sous un harnais DOM minimal (aucun navigateur requis).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as L from './logic.js';

const APP = path.dirname(fileURLToPath(import.meta.url));
const base = { version: 1, profil: { pseudo: 'Essai', cree: '2026-12-01' }, reglages: { jours: [1, 2, 3, 4, 5], depart: '2026-12-01', minParJour: 30 }, seances: {}, cartes: {}, jours: ['2026-12-01'] };

test('A1 : une sauvegarde exportée après EPR-A (format réel) se réimporte', () => {
  const passe = { date: '2026-12-20', correct: 10, verifie: 12, prevu: 12, pct: 83.3, verdict: 'valide' };
  const etat = { ...base, epreuves: { 'EPR-A': { date: '2026-12-20', version: '', dernier: passe, passations: [passe], premierValide: '2026-12-20', dernierValide: '2026-12-20' } } };
  assert.equal(L.validerSauvegarde(etat).ok, true, L.validerSauvegarde(etat).erreurs.join(' | '));
  assert.equal(L.validerSauvegarde({ ...base, epreuves: { 'EPR-A': { date: '2026-12-20', verdict: 'valide' } } }).ok, true); // ancien format plat
  assert.equal(L.validerSauvegarde({ ...base, epreuves: { 'EPR-A': { date: '2026-12-20' } } }).ok, false);
  assert.equal(L.validerSauvegarde({ ...base, epreuves: { 'EPR-A': { date: '2026-12-20', dernier: { date: 'hier', verdict: 'valide' } } } }).ok, false);
});

test('A2 : réglages invalides refusés à l’import, normalisés au chargement, planificateur sans gel ni plantage', () => {
  for (const r of [{ depart: 'x' }, { minParJour: 0 }, { minParJour: 'abc' }, { vitesseVoix: 'vite' }, { tailleAr: 99 }, { mode: 'x' }, { rappelHeure: '99:99' }, { inconnu: 1 }]) {
    assert.equal(L.validerSauvegarde({ ...base, reglages: { ...base.reglages, ...r } }).ok, false, JSON.stringify(r));
  }
  const n = L.normaliserReglages({ depart: 'x', minParJour: 0, mode: 'sombre', jours: [1, 1, 9, 'a'] }, { depart: '2026-12-01', minParJour: 30, mode: 'auto', jours: [1, 2, 3, 4, 5] });
  assert.deepEqual([n.depart, n.minParJour, n.mode, n.jours], ['2026-12-01', 30, 'sombre', [1, 2, 3, 4, 5]]);
  assert.deepEqual(L.planifier(10, [1, 2, 3], 'x', 30), []);
  assert.equal(L.dateFin(10, 0, [1, 2, 3], '2026-12-01'), '2026-12-01');
  assert.equal(L.dateFin(10, 30, [], '2026-12-01'), '2026-12-01');
  assert.ok(L.planifier(5, [1, 2, 3, 4, 5], '2026-12-07', 30).length >= 5);
});

test('A3 : rubriques importées contrôlées (profil, compétences, écoutes, clés spéciales)', () => {
  const refus = [
    { profil: { pseudo: 'Essai', prenom: 42 } },
    { competences: { x: { ko: 1, ok: 0, items: [], libelle: 42, seance: 42 } } },
    { ecoutes: { q: { audio: 42, seance: '../../etc' } } },
    { erreurs: JSON.parse('{"__proto__":1}') },
    { tests: { 'R-005': { pct: 140, date: '2026-12-01' } } },
    { enCours: { id: 42 } },
  ];
  for (const r of refus) assert.equal(L.validerSauvegarde({ ...base, ...r }).ok, false, JSON.stringify(r));
  assert.equal(L.validerSauvegarde({ ...base, competences: { 'A001.general': { ko: 1, ok: 0, items: ['A-001.q1'], libelle: 'Alphabet', seance: 'A-001' } },
    ecoutes: { 'A-001.q1': { seance: 'A-001', date: '2026-12-01', audio: 'بَابٌ', raison: 'absent' } } }).ok, true);
});

// ---- Harnais DOM minimal pour exécuter app.js ----
class El {
  constructor(tag) { this.nodeType = 1; this.tagName = tag.toUpperCase(); this.children = []; this.dataset = {}; this.attrs = {}; this.listeners = {};
    this._texte = ''; this.value = ''; this.checked = false; this.className = ''; this.style = { setProperty: (k, v) => { this.style[k] = v; } };
    this.classList = { add: (...c) => { this.className = [...new Set((this.className + ' ' + c.join(' ')).split(/\s+/).filter(Boolean))].join(' '); },
      remove: (...c) => { this.className = this.className.split(/\s+/).filter((x) => x && !c.includes(x)).join(' '); },
      toggle: (c, f) => { if (f) this.classList.add(c); else this.classList.remove(c); }, contains: (c) => this.className.split(/\s+/).includes(c) }; }
  append(...n) { for (const x of n.flat(9)) { if (x == null || x === false) continue;
    if (typeof x === 'string' || typeof x === 'number') { const t = new El('#text'); t._texte = String(x); t.nodeType = 3; this.children.push(t); }
    else { x.parent = this; this.children.push(x); } } }
  prepend(...n) { this.children = [...n, ...this.children]; }
  replaceChildren(...n) { this.children = []; this.append(...n); }
  replaceWith(n) { if (this.parent) { this.parent.children[this.parent.children.indexOf(this)] = n; n.parent = this.parent; } }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); }
  after(n) { if (this.parent) { this.parent.children.splice(this.parent.children.indexOf(this) + 1, 0, n); n.parent = this.parent; } }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return this.attrs[k] ?? null; }
  addEventListener(t, f) { (this.listeners[t] ??= []).push(f); }
  click() { (this.listeners.click || []).forEach((f) => f({ currentTarget: this, target: this, preventDefault() {} })); }
  focus() {} scrollIntoView() {} querySelector() { return null; } querySelectorAll() { return []; } closest() { return null; }
  get textContent() { return this._texte + this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this._texte = String(v); this.children = []; }
  set innerHTML(v) { this._texte = String(v).replace(/<[^>]*>/g, ''); this.children = []; }
  get innerHTML() { return this._texte; }
  get nextElementSibling() { if (!this.parent) return null; return this.parent.children[this.parent.children.indexOf(this) + 1] || null; }
}
let scenario = 0;
async function demarrerApp({ stockage = {}, hash = '#/', fetchEchoue = null } = {}) {
  const vue = new El('main');
  const store = new Map(Object.entries(stockage));
  globalThis.document = { getElementById: () => vue, createElement: (t) => new El(t), createElementNS: (_ns, t) => new El(t),
    querySelector: (s) => (s.includes('theme-color') ? new El('meta') : null), querySelectorAll: () => [], body: new El('body'), documentElement: new El('html'), addEventListener: () => {}, hidden: false };
  globalThis.window = globalThis;
  globalThis.addEventListener = () => {}; globalThis.scrollTo = () => {}; globalThis.innerHeight = 800; globalThis.innerWidth = 390;
  const si = setInterval; globalThis.setInterval = (...a) => { const i = si(...a); i.unref?.(); return i; };
  globalThis.location = { hash, protocol: 'http:', reload: () => {} };
  Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true });
  globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
  globalThis.matchMedia = () => ({ matches: false, addEventListener: () => {} });
  globalThis.MutationObserver = class { observe() {} };
  globalThis.Audio = class { play() { return Promise.resolve(); } pause() {} };
  globalThis.alert = () => {}; globalThis.confirm = () => true;
  globalThis.caches = { open: async () => ({ put: async () => {}, match: async () => undefined }), delete: async () => true, keys: async () => [] };
  globalThis.fetch = async (url) => { const u = String(url); if (fetchEchoue && u.includes(fetchEchoue)) throw new Error('réseau coupé (simulé)');
    const txt = fs.readFileSync(path.join(APP, u), 'utf8'); return { ok: true, status: 200, json: async () => JSON.parse(txt), text: async () => txt }; };
  const erreurs = []; const onRej = (e) => erreurs.push(String(e?.message || e)); process.on('unhandledRejection', onRej);
  await import(`file://${APP}/app.js?scenario=${++scenario}`);
  await new Promise((r) => setTimeout(r, 250));
  process.off('unhandledRejection', onRej);
  const tous = (el = vue, acc = []) => { acc.push(el); el.children.forEach((c) => tous(c, acc)); return acc; };
  return { vue, store, erreurs, tous, texte: () => vue.textContent, bouton: (re) => tous().find((e) => e.tagName === 'BUTTON' && re.test(e.textContent)) };
}
const etatNeuf = (extra = {}) => JSON.stringify({ ...base, enAttente: [], introduits: {}, erreurs: {}, ...extra });

test('A2/A4/A5/A6 : app.js — réglages corrompus, copies illisibles, version future, tout effacer, copie abîmée', async () => {
  let a = await demarrerApp({ stockage: { mam_v1: etatNeuf({ reglages: { jours: [1, 2, 3, 4, 5], depart: 'x', minParJour: 0 } }) } });
  assert.match(a.texte(), /Bonjour, Essai/); assert.deepEqual(a.erreurs, []);
  a = await demarrerApp({ stockage: { mam_v1: '{corrompu2', mam_v1_illisible: JSON.stringify({ date: '2026-12-01', texte: '{ancien' }) } });
  const copies = JSON.parse(a.store.get('mam_v1_illisible'));
  assert.deepEqual(copies.map((c) => c.texte), ['{ancien', '{corrompu2']); // les deux copies conservées
  const futur = JSON.stringify({ version: 2, profil: { pseudo: 'Futur' }, seances: { 'A-001': { date: '2026-12-01', pct: 90 } } });
  a = await demarrerApp({ stockage: { mam_v1: futur } });
  assert.match(a.texte(), /plus récente/); assert.equal(a.store.get('mam_v1'), futur); // rien écrasé
  a = await demarrerApp({ stockage: { mam_v1: etatNeuf(), mam_v1_avant_import: JSON.stringify({ date: '2026-12-01', texte: etatNeuf() }),
    mam_v1_illisible: JSON.stringify({ date: '2026-12-01', texte: 'x' }) }, hash: '#/reglages' });
  a.bouton(/Tout effacer/).click(); await new Promise((r) => setTimeout(r, 100));
  assert.deepEqual([...a.store.keys()], ['mam_v1']); // copies et rappel effacés aussi
  a = await demarrerApp({ stockage: { mam_v1: etatNeuf(), mam_v1_avant_import: '{pas json' }, hash: '#/reglages' });
  assert.match(a.texte(), /Réglages/); assert.deepEqual(a.erreurs, []);
});

test('D1/C1 : ة et ى ont une commande son visible ; un chargement coupé affiche une erreur réessayable', async () => {
  const a = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/lexique' });
  for (const lettre of ['ة', 'ى']) {
    const bloc = a.tous().find((e) => e.className?.split(' ').includes('mot')
      && a.tous(e).some((c) => c.className?.split(' ').includes('ar') && c.textContent.trim() === lettre));
    assert.ok(bloc, `bloc ${lettre} au lexique`);
    const boutons = a.tous(bloc).filter((e) => e.tagName === 'BUTTON');
    assert.ok(boutons.some((b) => b.attrs['data-son-indisponible'] !== undefined), `${lettre} : bouton « à venir » présent (pas de place vide muette)`);
  }
  const b = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/seance/A-001', fetchEchoue: 'seances/A-001' });
  assert.match(b.texte(), /n’a pas pu être chargé/);
  assert.ok(b.bouton(/Réessayer/), 'bouton Réessayer');
  assert.deepEqual(b.erreurs, []); // plus de promesse rejetée en silence
});

test('B1/B3/B5 : service worker limité à son cache, repli navigation, manifest aligné', () => {
  const sw = fs.readFileSync(path.join(APP, 'sw.js'), 'utf8');
  assert.ok(!sw.includes('caches.match('), 'plus de lecture dans tous les caches de l’origine');
  assert.match(sw, /caches\.open\(VERSION\)/);
  assert.match(sw, /mode === 'navigate'/);
  assert.match(sw, /mam-2026-12-24/);
  const manifest = JSON.parse(fs.readFileSync(path.join(APP, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.theme_color, '#f8f7f2');
  assert.equal(manifest.id, './');
  const app = fs.readFileSync(path.join(APP, 'app.js'), 'utf8');
  assert.match(app, /'#\/epreuve', '#\/cartes'/); // jamais de rechargement pendant épreuve/cartes
  assert.match(app, /signalerHorsLigneIncomplet/);
});

test('1.2 : une séance inconnue (A-999) est gardée mais pas comptée ; une sauvegarde actuelle reste acceptée', () => {
  const connues = new Set(JSON.parse(fs.readFileSync(path.join(APP, 'content/fr/index.json'), 'utf8')).seances.map((s) => s.id));
  const s = { date: '2026-12-20', pct: 90 };
  const v = L.validerSauvegarde({ ...base, seances: { 'A-001': s, 'A-999': s } }, connues);
  assert.equal(v.ok, true, v.erreurs.join(' | '));
  assert.deepEqual([v.resume.seances, v.resume.inconnues], [1, 1]);
  const actuelle = L.validerSauvegarde({ ...base, seances: { 'A-001': s, 'B-006': s } }, connues);
  assert.deepEqual([actuelle.ok, actuelle.resume.seances, actuelle.resume.inconnues], [true, 2, 0]);
  assert.equal(L.validerSauvegarde({ ...base, seances: { 'A-999': s } }).resume.seances, 1); // sans liste : comportement d'avant
});
