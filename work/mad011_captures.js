// MAD-011 : captures avant / après des écrans à haut-parleurs (390 px clair, 320 px sombre), profil fictif neuf.
// Lancer : node work/mad011_captures.js <url> <dossier> <étiquette>  (avant : 5bd85c7 servi à part ; après : main)
const { chromium } = require('playwright');
const fs = require('fs');
const [URL, dossier, etiquette] = process.argv.slice(2);
const jour = new Date().toISOString().slice(0, 10);
const neuf = (extra = {}) => ({ version: 1, profil: { pseudo: 'Essai', cree: jour }, reglages: { jours: [1, 2, 3, 4, 5] }, seances: {}, cartes: {}, enAttente: [], introduits: {}, jours: [], erreurs: {}, ...extra });
const ECRANS = {
  'lettre-ba': [neuf(), '#/alphabet/1'],
  'lexique': [neuf(), '#/lexique'],
  'album-B-006': [neuf(), '#/album/B-006'],
  'A-004-lecon': [neuf({ enCours: { id: 'A-004', etape: 'comprendre', date: jour } }), '#/seance/A-004', true],
  'B-001-lecon': [neuf({ enCours: { id: 'B-001', etape: 'comprendre', date: jour } }), '#/seance/B-001', true],
};
(async () => {
  fs.mkdirSync(dossier, { recursive: true });
  const nav = await chromium.launch();
  for (const [largeur, sombre] of [[390, false], [320, true]]) for (const [nom, [etat, hash, reprendre]] of Object.entries(ECRANS)) {
    const ctx = await nav.newContext({ viewport: { width: largeur, height: 760 }, deviceScaleFactor: 2, locale: 'fr-FR', colorScheme: sombre ? 'dark' : 'light' });
    await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, etat);
    const p = await ctx.newPage();
    await p.goto(URL + hash); await p.waitForTimeout(1200);
    if (reprendre) { await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(800); }
    const n = await p.locator('button.son:not(.indisponible)').count(), i = await p.locator('button.son.indisponible').count();
    await p.screenshot({ path: `${dossier}/${etiquette}-${nom}-${largeur}${sombre ? '-sombre' : ''}.png` });
    console.log(`${etiquette} ${nom} ${largeur}${sombre ? ' sombre' : ''} : ${n} haut-parleur(s), ${i} « son indisponible »`);
    await ctx.close();
  }
  await nav.close();
})();
