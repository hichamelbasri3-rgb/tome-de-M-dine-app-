// Captures d'écran « avant / après » des écrans touchés par le cahier, sur un téléphone de 390 px.
// Lancer : (cd app && python3 -m http.server 8765) puis node tests/captures.js <dossier> [nom…]
// Chaque capture part d'un profil fictif posé dans le stockage local : aucune vraie progression n'est utilisée.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const URL = process.env.URL || 'http://localhost:8765/';
const dossier = process.argv[2] || 'captures';
const voulues = process.argv.slice(3);
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'profil_ancien_v1.json'), 'utf8'));
const aujourdhui = new Date().toISOString().slice(0, 10);
const neuf = (extra = {}) => ({ version: 1, profil: { pseudo: 'Essai', cree: aujourdhui }, reglages: { jours: [1, 2, 3, 4, 5] }, seances: {}, cartes: {}, enAttente: [], introduits: {}, jours: [], erreurs: {}, dernierExport: aujourdhui, rappelExport: aujourdhui, ...extra });
const reprise = (id, etape) => neuf({ enCours: { id, etape, date: aujourdhui } });

const CAS = {
  // A-001 : le cours sur la liaison (exemple بَابٌ)
  'A-001-cours': { etat: reprise('A-001', 'comprendre'), hash: '#/seance/A-001', avant: async (p) => { await p.getByRole('button', { name: /Reprendre/ }).click(); } },
  // A-002 : le cours sur la durée des voyelles
  'A-002-cours': { etat: reprise('A-002', 'comprendre'), hash: '#/seance/A-002', avant: async (p) => { await p.getByRole('button', { name: /Reprendre/ }).click(); } },
  // B-006 : objectif et devinette
  'B-006-objectif': { etat: reprise('B-006', 'objectif'), hash: '#/seance/B-006', avant: async (p) => { await p.getByRole('button', { name: /Reprendre/ }).click(); } },
  // Album B-006
  'B-006-album': { etat: neuf(), hash: '#/album/B-006' },
  // Certificats avec le profil fictif ancien (15 séances A à 0 %, R-005 réussi)
  'certificat-A': { etat: fixture, hash: '#/certificat/A' },
  'certificat-B': { etat: fixture, hash: '#/certificat/B' },
  'progres': { etat: fixture, hash: '#/progres' },
  'reglages-sauvegarde': { etat: fixture, hash: '#/reglages', avant: async (p) => { await p.getByText(/Sauvegarde/).first().scrollIntoViewIfNeeded(); } },
  'erreurs': { etat: neuf({ erreurs: { 'بَابٌ': 2 }, competences: { 'A001.liaison.apres_alif': { ko: 1, ok: 0, items: ['A-001.q6'], dernierKo: aujourdhui } } }), hash: '#/erreurs' },
};
// Lot 3 : les trois séances pilotes, étape par étape (Reprendre à l'étape voulue).
for (const id of ['A-001', 'B-006', 'B-005']) for (const etape of ['objectif', 'comprendre', 'entrainer', 'retenir', 'verifier'])
  CAS[`pilote-${id}-${etape}`] = { etat: reprise(id, etape), hash: `#/seance/${id}`, avant: async (p) => { await p.getByRole('button', { name: /Reprendre/ }).click(); } };

(async () => {
  fs.mkdirSync(dossier, { recursive: true });
  const nav = await chromium.launch();
  for (const [nom, cas] of Object.entries(CAS)) {
    if (voulues.length && !voulues.includes(nom)) continue;
    const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-FR' });
    await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, cas.etat);
    const p = await ctx.newPage();
    await p.goto(URL + cas.hash);
    await p.waitForTimeout(700);
    try { if (cas.avant) await cas.avant(p); } catch (e) { console.log(nom, ': étape préalable impossible :', e.message.split('\n')[0]); }
    await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(dossier, `${nom}.png`), fullPage: true });
    console.log('capture :', nom);
    await ctx.close();
  }
  await nav.close();
})();
