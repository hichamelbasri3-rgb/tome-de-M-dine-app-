// Lot 5K (V4) : captures comparables avant / après des cinq pilotes, téléphone 390 × 844.
// Lancer : ancienne appli (commit cd1f726) servie sur AVANT, nouvelle sur APRES, puis
//   AVANT=http://localhost:8766/ APRES=http://localhost:8765/ node tests/captures_pilotes.js <dossier>
// Profil fictif posé dans le stockage local ; rien de réel n'est utilisé. Un écran absent de l'ancienne
// version (ex. « Exemples corrigés ») est noté « absent avant ».
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const AVANT = process.env.AVANT || 'http://localhost:8766/', APRES = process.env.APRES || 'http://localhost:8765/';
const dossier = process.argv[2] || 'captures_pilotes';
const auj = new Date().toISOString().slice(0, 10);
const neuf = (extra = {}) => ({ version: 1, profil: { pseudo: 'Essai', cree: auj }, reglages: { jours: [1, 2, 3, 4, 5] }, seances: {}, cartes: {}, enAttente: [], introduits: {}, jours: [], erreurs: {}, dernierExport: auj, rappelExport: auj, ...extra });
const reprise = (id, etape) => neuf({ enCours: { id, etape, date: auj } });
const reprendre = async (p) => { const b = p.getByRole('button', { name: /Reprendre/ }); if (!(await b.count())) return false; await b.first().click(); await p.waitForTimeout(500); return true; };
const sansVoix = () => { Object.defineProperty(window, 'speechSynthesis', { value: undefined }); };

const ECRANS = [];
// IDS=A-003,B-002 … : autres séances (généralisation G3-G4) ; ETIQUETTE : nom de la version « avant » dans le bilan
const IDS = process.env.IDS ? process.env.IDS.split(',') : ['A-001', 'A-002', 'A-004', 'B-001', 'B-006'];
for (const id of IDS) {
  ECRANS.push([`${id}-lecon`, reprise(id, 'comprendre'), `#/seance/${id}`, reprendre]);
  ECRANS.push([`${id}-exemples`, reprise(id, 'exemples'), `#/seance/${id}`, async (p) => (await reprendre(p)) && (await p.locator('[data-exemple]').count()) > 0]);
  ECRANS.push([`${id}-exercices`, reprise(id, 'entrainer'), `#/seance/${id}`, reprendre]);
  ECRANS.push([`${id}-synthese`, reprise(id, 'retenir'), `#/seance/${id}`, reprendre]);
  ECRANS.push([`${id}-album`, neuf(), `#/album/${id}`, async (p) => !(await p.getByText('Une fiche par séance').count())]); // sans fiche, l'appli montre la liste de l'Album
}
if (!process.env.IDS) ECRANS.push(['A-004-lettre-sans-voix', neuf(), '#/alphabet/4', null, sansVoix]);
if (!process.env.IDS) ECRANS.push(['A-004-exercices-sans-voix', reprise('A-004', 'entrainer'), '#/seance/A-004', reprendre, sansVoix]);

(async () => {
  fs.mkdirSync(dossier, { recursive: true });
  const nav = await chromium.launch(), bilan = [];
  for (const [nom, etat, hash, avant, init] of ECRANS) {
    const ligne = [nom];
    for (const [version, base] of [['avant', AVANT], ['apres', APRES]]) {
      const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, locale: 'fr-FR' });
      if (init) await ctx.addInitScript(init);
      await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, etat);
      // Capture pleine page : la barre du bas, fixe, resterait figée au milieu ; on la retire de la comparaison.
      await ctx.addInitScript(() => document.addEventListener('DOMContentLoaded', () => document.head.append(Object.assign(document.createElement('style'), { textContent: '.menu { display: none !important; }' }))));
      const p = await ctx.newPage(); const erreurs = []; p.on('pageerror', (e) => erreurs.push(e.message));
      await p.goto(base + hash); await p.waitForTimeout(700);
      const ok = avant ? await avant(p) : true;
      await p.mouse.move(0, 0); await p.waitForTimeout(200); // pas de survol resté sur un choix (il ressemblerait à une réponse désignée)
      if (ok) await p.screenshot({ path: path.join(dossier, `${nom}-${version}.png`), fullPage: true });
      ligne.push(ok ? (erreurs.length ? `capturé, erreur JS : ${erreurs[0]}` : 'capturé') : `absent ${version === 'avant' ? 'avant' : 'après'}`);
      await ctx.close();
    }
    bilan.push(`| ${ligne.join(' | ')} |`);
  }
  await nav.close();
  const md = `| Écran | Avant (${process.env.ETIQUETTE || 'cd1f726'}) | Après (V4) |` + '\n|---|---|---|\n' + bilan.join('\n');
  fs.writeFileSync(path.join(dossier, 'bilan.md'), md + '\n'); console.log(md);
})();
