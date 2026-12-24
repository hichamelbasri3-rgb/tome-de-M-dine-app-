// Non-régression accessibilité (revérification E-05 à E-08, 24 décembre 2026) :
// h1 de la fiche de lettre, document.title par écran, noms accessibles contextuels
// (boutons Écouter, mots touchables), focus après réponse (exercice, cartes),
// maxlength de la saisie libre. app.js est exécuté sous un harnais DOM Node
// (aucun navigateur requis), avec MutationObserver et focus réellement suivis :
// ce que le harnais prouve, c'est le DOM produit ; lecteur d'écran et clavier
// réel restent à vérifier dans un navigateur (voir reverification G).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = path.dirname(fileURLToPath(import.meta.url));
const base = { version: 1, profil: { pseudo: 'Essai', cree: '2026-12-01' }, reglages: { jours: [1, 2, 3, 4, 5], depart: '2026-12-01', minParJour: 30 }, seances: {}, cartes: {}, jours: ['2026-12-01'] };

// ---- Sélecteurs minimaux : tag, .classe, [attr], [attr="v"], :not(...), descendant, virgule ----
function correspondSimple(el, simple) {
  if (!el || el.nodeType !== 1) return false;
  const nots = [...simple.matchAll(/:not\(([^)]+)\)/g)].map((m) => m[1]);
  const reste = simple.replace(/:not\([^)]+\)/g, '');
  const tag = reste.match(/^[a-zA-Z][\w-]*/)?.[0];
  if (tag && el.tagName !== tag.toUpperCase()) return false;
  for (const c of reste.matchAll(/\.([\w-]+)/g)) if (!el.classList.contains(c[1])) return false;
  for (const a of reste.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)) {
    const v = el.getAttribute(a[1]);
    if (v === null || (a[2] !== undefined && v !== a[2])) return false;
  }
  return nots.every((n) => !correspondSimple(el, n));
}
function correspond(el, selecteur) {
  return selecteur.split(',').some((groupe) => {
    const parties = groupe.trim().split(/\s+/);
    if (!correspondSimple(el, parties.at(-1))) return false;
    let ancetre = el.parent;
    for (const partie of parties.slice(0, -1).reverse()) {
      while (ancetre && !correspondSimple(ancetre, partie)) ancetre = ancetre.parent;
      if (!ancetre) return false;
      ancetre = ancetre.parent;
    }
    return true;
  });
}

// ---- Harnais DOM : enfants/texte, dataset synchronisé, focus, observateurs ----
let observateurs = [];
function notifier(el) {
  for (const o of observateurs) {
    if (!o.cible || o.enAttente) continue;
    let n = el;
    while (n && n !== o.cible) n = n.parent;
    if (n === o.cible) { o.enAttente = true; queueMicrotask(() => { o.enAttente = false; if (o.cible) o.cb([], o); }); }
  }
}
const kebab = (k) => k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const camel = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
class El {
  constructor(tag) {
    this.nodeType = 1; this.tagName = tag.toUpperCase(); this.parent = null;
    this._noeuds = []; this.attrs = {}; this.listeners = {}; this._texte = '';
    this.value = ''; this.checked = false; this.className = ''; this.hidden = false; this.disabled = false;
    this.style = { setProperty: (k, v) => { this.style[k] = v; } };
    this.classList = {
      add: (...c) => { this.className = [...new Set((this.className + ' ' + c.join(' ')).split(/\s+/).filter(Boolean))].join(' '); },
      remove: (...c) => { this.className = this.className.split(/\s+/).filter((x) => x && !c.includes(x)).join(' '); },
      toggle: (c, f) => { if (f) this.classList.add(c); else this.classList.remove(c); },
      contains: (c) => this.className.split(/\s+/).includes(c),
    };
    this.dataset = new Proxy({}, {
      get: (_, k) => this.attrs['data-' + kebab(String(k))],
      set: (_, k, v) => { this.attrs['data-' + kebab(String(k))] = String(v); return true; },
      deleteProperty: (_, k) => { delete this.attrs['data-' + kebab(String(k))]; return true; },
    });
    Object.defineProperty(this, 'tabIndex', {
      get: () => (this.attrs.tabindex === undefined ? -1 : Number(this.attrs.tabindex)),
      set: (v) => { this.attrs.tabindex = String(v); },
    });
  }
  get children() { return this._noeuds.filter((n) => n.nodeType === 1); }
  get firstChild() { return this._noeuds[0] || null; }
  get lastChild() { return this._noeuds.at(-1) || null; }
  get isConnected() { let n = this; while (n) { if (n._racine) return true; n = n.parent; } return false; }
  append(...noeuds) {
    for (const x of noeuds.flat(9)) {
      if (x == null || x === false) continue;
      if (typeof x === 'string' || typeof x === 'number') { const t = new El('#text'); t._texte = String(x); t.nodeType = 3; t.parent = this; this._noeuds.push(t); }
      else { x.remove(); x.parent = this; this._noeuds.push(x); }
    }
    notifier(this);
  }
  prepend(...noeuds) { const avant = [...this._noeuds]; this._noeuds = []; this.append(...noeuds, ...avant); }
  replaceChildren(...noeuds) { this._noeuds.forEach((n) => { n.parent = null; }); this._noeuds = []; this.append(...noeuds); }
  replaceWith(n) { if (!this.parent) return; const i = this.parent._noeuds.indexOf(this); n.remove(); n.parent = this.parent; this.parent._noeuds[i] = n; const p = this.parent; this.parent = null; notifier(p); }
  remove() { if (!this.parent) return; const p = this.parent; p._noeuds = p._noeuds.filter((c) => c !== this); this.parent = null; notifier(p); }
  after(n) { if (!this.parent) return; n.remove(); n.parent = this.parent; this.parent._noeuds.splice(this.parent._noeuds.indexOf(this) + 1, 0, n); notifier(this.parent); }
  before(n) { if (!this.parent) return; n.remove(); n.parent = this.parent; this.parent._noeuds.splice(this.parent._noeuds.indexOf(this), 0, n); notifier(this.parent); }
  setAttribute(k, v) {
    this.attrs[k] = String(v);
    if (k === 'class') this.className = String(v);
    if (k === 'value') this.value = String(v);
    if (k === 'hidden') this.hidden = true;
    if (k === 'disabled') this.disabled = true;
    if (k === 'checked') this.checked = true;
    if (k === 'id') this.id = String(v);
  }
  getAttribute(k) {
    if (k === 'class') return this.className || null;
    return this.attrs[k] ?? null;
  }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener(t, f) { (this.listeners[t] ??= []).push(f); }
  click() { if (this.disabled) return; (this.listeners.click || []).forEach((f) => f({ currentTarget: this, target: this, preventDefault() {} })); }
  focus() { if (globalThis.document) globalThis.document.activeElement = this; }
  scrollIntoView() {}
  contains(autre) { let n = autre; while (n) { if (n === this) return true; n = n.parent; } return false; }
  closest(selecteur) { let n = this; while (n) { if (correspond(n, selecteur)) return n; n = n.parent; } return null; }
  matches(selecteur) { return correspond(this, selecteur); }
  querySelectorAll(selecteur) {
    const trouves = [];
    const visite = (el) => { for (const c of el.children) { if (correspond(c, selecteur)) trouves.push(c); visite(c); } };
    visite(this);
    return trouves;
  }
  querySelector(selecteur) { return this.querySelectorAll(selecteur)[0] || null; }
  get textContent() { return this._texte + this._noeuds.map((c) => c.textContent).join(''); }
  set textContent(v) { this._texte = String(v); this._noeuds = []; notifier(this); }
  set innerHTML(v) { this._texte = String(v).replace(/<[^>]*>/g, ''); this._noeuds = []; }
  get innerHTML() { return this._texte; }
  get nextElementSibling() {
    if (!this.parent) return null;
    const freres = this.parent.children;
    return freres[freres.indexOf(this) + 1] || null;
  }
}

let scenario = 0;
async function demarrerApp({ stockage = {}, hash = '#/' } = {}) {
  observateurs = [];
  const vue = new El('main'); vue._racine = true;
  const body = new El('body'); body._racine = true;
  const store = new Map(Object.entries(stockage));
  globalThis.document = {
    getElementById: (id) => (id === 'vue' ? vue : null),
    createElement: (t) => new El(t), createElementNS: (_ns, t) => new El(t),
    querySelector: (s) => (s.includes('theme-color') ? new El('meta') : null), querySelectorAll: () => [],
    body, documentElement: new El('html'), addEventListener: () => {}, hidden: false,
    activeElement: null, title: 'MADINA · Mon arabe de Médine',
  };
  globalThis.window = globalThis;
  globalThis.addEventListener = () => {}; globalThis.scrollTo = () => {};
  globalThis.innerHeight = 800; globalThis.innerWidth = 390;
  const si = setInterval; globalThis.setInterval = (...a) => { const i = si(...a); i.unref?.(); return i; };
  globalThis.location = { hash, protocol: 'http:', href: 'http://essai/' + hash, reload: () => {}, replace: () => {} };
  globalThis.history = { pushState: () => {}, back: () => {} };
  Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true });
  globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
  globalThis.matchMedia = () => ({ matches: false, addEventListener: () => {} });
  globalThis.MutationObserver = class {
    constructor(cb) { this.cb = cb; this.cible = null; this.enAttente = false; observateurs.push(this); }
    observe(cible) { this.cible = cible; }
    disconnect() { this.cible = null; }
  };
  globalThis.Audio = class { play() { return Promise.resolve(); } pause() {} };
  globalThis.alert = () => {}; globalThis.confirm = () => true;
  globalThis.caches = { open: async () => ({ put: async () => {}, match: async () => undefined }), delete: async () => true, keys: async () => [] };
  globalThis.fetch = async (url) => {
    const u = String(url);
    const txt = fs.readFileSync(path.join(APP, u), 'utf8');
    return { ok: true, status: 200, json: async () => JSON.parse(txt), text: async () => txt };
  };
  const erreurs = []; const onRej = (e) => erreurs.push(String(e?.message || e)); process.on('unhandledRejection', onRej);
  await import(`file://${APP}/app.js?scenario-a11y=${++scenario}`);
  await new Promise((r) => setTimeout(r, 250));
  process.off('unhandledRejection', onRej);
  const tous = (el = vue, acc = []) => { acc.push(el); el.children.forEach((c) => tous(c, acc)); return acc; };
  return {
    vue, store, erreurs, tous,
    texte: () => vue.textContent,
    titre: () => globalThis.document.title,
    actif: () => globalThis.document.activeElement,
    bouton: (re) => tous().find((e) => e.tagName === 'BUTTON' && re.test(e.textContent)),
    attendre: (ms = 60) => new Promise((r) => setTimeout(r, ms)),
  };
}
const etatNeuf = (extra = {}) => JSON.stringify({ ...base, enAttente: [], introduits: {}, erreurs: {}, ...extra });

test('E-05 : fiche de lettre avec un seul h1, document.title suit l’écran', async () => {
  const a = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/alphabet/5' }); // ḥāʾ ح
  const h1 = a.tous().filter((e) => e.tagName === 'H1');
  assert.equal(h1.length, 1, 'exactement un h1 sur la fiche de lettre');
  assert.match(h1[0].textContent, /ḥāʾ/);
  assert.match(h1[0].textContent, /ح/);
  assert.equal(a.titre(), "ḥāʾ ح · MADINA");
  assert.deepEqual(a.erreurs, []);

  const b = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/lexique' });
  assert.equal(b.titre(), 'Lexique · MADINA');
  const c = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/' });
  assert.match(c.titre(), /^Bonjour, Essai\. · MADINA$/);
});

test('E-08 : boutons Écouter et mots touchables nommés par leur contexte', async () => {
  const a = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/lexique' });
  const sons = a.tous().filter((e) => e.tagName === 'BUTTON' && e.attrs['data-son'] !== undefined);
  assert.ok(sons.length > 20, `boutons son au lexique : ${sons.length}`);
  for (const b of sons) assert.match(b.attrs['aria-label'] || '', /^Écouter .+/, `libellé contextuel, pas « Écouter » seul (${b.attrs['data-son']})`);
  assert.ok(new Set(sons.map((b) => b.attrs['aria-label'])).size > 20, 'libellés distinguables les uns des autres');
  // ة / ى : commande « à venir » elle aussi contextuelle
  const aVenir = a.tous().filter((e) => e.attrs['data-son-indisponible'] !== undefined);
  assert.ok(aVenir.length >= 2 && aVenir.every((b) => /^Son à venir pour .+, réessayer$/.test(b.attrs['aria-label'] || '')), 'sons à venir nommés');
  // mots arabes touchables (rendreEcoutable via MutationObserver)
  const touchables = a.tous().filter((e) => e.classList?.contains('ecoutable'));
  assert.ok(touchables.length > 20, `mots touchables : ${touchables.length}`);
  for (const el of touchables) {
    assert.equal(el.attrs.role, 'button');
    assert.match(el.attrs['aria-label'] || '', /^Écouter .+/, 'mot touchable : action + mot en lettres latines');
  }
  // recherche bornée
  const recherche = a.tous().find((e) => e.tagName === 'INPUT' && e.attrs.type === 'search');
  assert.equal(recherche.attrs.maxlength, '100');
  assert.deepEqual(a.erreurs, []);

  // Album : mot à toucher = écouter ET voir le sens
  const b = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/album/A-001' });
  const motsLus = b.tous().filter((e) => e.classList?.contains('mot-lu'));
  assert.ok(motsLus.length > 0, 'mots touchables de la fiche album');
  for (const el of motsLus) assert.match(el.attrs['aria-label'] || '', /^(Écouter et voir le sens|Voir le sens) : .+/, `mot-lu nommé : ${el.attrs['aria-label']}`);
  assert.deepEqual(b.erreurs, []);
});

test('E-07 : focus après réponse — exercice (Continuer) et cartes (première note)', async () => {
  // Première vérification de la leçon A-002 : QCM, réponse -> retour + Continuer focalisé
  const a = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/seance/A-002' });
  a.bouton(/Commencer la leçon/).click();
  await a.attendre();
  for (let i = 0; i < 20 && !a.bouton(/^bi$/); i++) { a.bouton(/^Continuer$/).click(); await a.attendre(); }
  const choix = a.bouton(/^bi$/);
  assert.ok(choix, 'choix de la vérification présent');
  choix.click();
  await a.attendre();
  assert.match(a.texte(), /Juste/);
  assert.equal(a.actif()?.textContent.trim(), 'Continuer', 'focus sur Continuer, pas perdu sur body');
  assert.deepEqual(a.erreurs, []);

  // Cartes : Voir la réponse -> première note focalisée
  const b = await demarrerApp({
    stockage: { mam_v1: etatNeuf({ cartes: { 'بَابٌ': { box: 1, due: '2020-01-01' } } }) },
    hash: '#/cartes',
  });
  assert.equal(b.titre(), 'Révision · MADINA');
  b.bouton(/Commencer/).click();
  await b.attendre();
  const voir = b.bouton(/Voir la réponse/);
  assert.ok(voir, 'carte ar-fr : bouton Voir la réponse');
  voir.click();
  await b.attendre();
  assert.match(b.actif()?.textContent || '', /À revoir/, 'focus sur la première note après Voir la réponse');
  assert.equal(b.titre(), 'Révision · MADINA', 'écran sans h1 : titre de contexte gardé');
  assert.deepEqual(b.erreurs, []);
});

test('M7 : toute saisie libre est bornée par maxlength (source)', () => {
  const app = fs.readFileSync(path.join(APP, 'app.js'), 'utf8');
  const zones = [...app.matchAll(/h\('textarea', \{([^}]*)\}\)/g)];
  assert.ok(zones.length >= 4, `zones de saisie libre : ${zones.length}`);
  for (const [, attrs] of zones) assert.match(attrs, /maxlength: \d+/, `textarea bornée : ${attrs.trim()}`);
  // aucun bouton Écouter générique ne subsiste hors réponses à trouver (dictée, carte d'écoute)
  const generiques = [...app.matchAll(/'aria-label': 'Écouter'/g)];
  assert.equal(generiques.length, 1, 'seule la carte d’écoute garde « Écouter » (le son est la réponse)');
  assert.match(app, /document\.title =/);
});

test('6.2 : tableau défilant atteignable au clavier, en-têtes de colonne, canevas de tracé décrit', async () => {
  const a = await demarrerApp({ stockage: { mam_v1: etatNeuf() }, hash: '#/grammaire/pronoms' });
  const zones = a.tous().filter((e) => e.classList?.contains('tableau-defile'));
  assert.ok(zones.length >= 1, 'un tableau défilant');
  for (const z of zones) {
    assert.equal(z.getAttribute('tabindex'), '0');
    assert.equal(z.getAttribute('role'), 'region');
    assert.match(z.getAttribute('aria-label') || '', /^Tableau : /);
  }
  const th = a.tous().filter((e) => e.tagName === 'TH');
  assert.ok(th.length && th.every((e) => e.getAttribute('scope') === 'col'), 'th scope="col"');
  assert.deepEqual(a.erreurs, []);
  const app = fs.readFileSync(path.join(APP, 'app.js'), 'utf8');
  assert.match(app, /h\('canvas', \{ class: 'trace'[^}]*role: 'img'[^}]*'aria-describedby': 'consigne-trace'/);
  assert.match(app, /id: 'consigne-trace'/);
});

test('6.4 : tout observateur propre à un écran est suivi et déconnecté au changement d’écran (source)', () => {
  const app = fs.readFileSync(path.join(APP, 'app.js'), 'utf8');
  const tous = [...app.matchAll(/new (Mutation|Resize|Intersection)Observer\(/g)].map((m) => app.slice(Math.max(0, m.index - 6), m.index + 40));
  const libres = tous.filter((t) => !t.startsWith('suivi(') && !t.includes('(rendreEcoutable)')); // seul l'observateur global de la vue reste
  assert.deepEqual(libres, []);
  assert.match(app, /function router\(\) \{[\s\S]{0,300}observateurs\.splice\(0\)\.forEach\(\(o\) => o\.disconnect\(\)\)/);
});
