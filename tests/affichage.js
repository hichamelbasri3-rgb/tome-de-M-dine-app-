// Essais d'affichage du lot 5J (V4) : largeurs, thèmes, rotation, zoom 200 %, clavier.
// Lancer : (cd app && python3 -m http.server 8765) puis node tests/affichage.js
// CAPTURES=<dossier> garde une capture (écran visible, pas la page entière) par cas.
// Mesuré : défilement horizontal, texte qui déborde de son bouton ou de son onglet, zones à toucher < 44 px,
// focus clavier visible. Non mesurable ici : vrai clavier virtuel, Safari, lecteur d'écran (voir rapport_tests.md).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const URL = process.env.URL || 'http://localhost:8765/';
const CAPT = process.env.CAPTURES || null;
const auj = (() => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();
const etat = (mode) => ({ version: 1, profil: { pseudo: 'Essai', cree: auj }, reglages: { jours: [1, 2, 3, 4, 5], mode }, seances: { 'A-001': { date: auj, pct: 100 } }, cartes: {}, enAttente: [], introduits: {}, jours: [auj], erreurs: { 'A-001#1': 1 }, raisons: { 'A-001#1': { mod: 'reconnaissance', le: auj, src: 'revision' } }, dernierExport: auj, rappelExport: auj });

const ECRANS = [['accueil', '#/'], ['alphabet', '#/alphabet'], ['revision', '#/cartes'], ['profil', '#/profil'], ['parcours', '#/parcours'], ['lettre', '#/alphabet/2'], ['erreurs', '#/erreurs'], ['album', '#/album/B-006'], ['lecon', '#/seance/B-006'], ['semaine', '#/semaine'], ['reglages', '#/reglages'], ['lettres', '#/lettres'], ['progres', '#/progres']];
// Zones à toucher < 44 px : défaut bloquant (MAD-014, lot 6.1). La zone d'une case à cocher comprend son libellé cliquable.
// Exceptions : .mot-touche, .ecoutable = mots touchables dans une phrase arabe (exception « en ligne » du critère WCAG 2.5.8).
// SEANCES=A-003,B-002… : ajoute la fiche d'album de ces séances (audit de la généralisation, G6)
if (process.env.SEANCES) ECRANS.push(...process.env.SEANCES.split(',').map((id) => [`album-${id}`, `#/album/${id}`]));
const SEANCES_LUES = ['A-003', 'B-001', 'B-004'];
const FORMATS = [
  ['320', { width: 320, height: 568 }], ['360', { width: 360, height: 740 }], ['390', { width: 390, height: 844 }],
  ['430', { width: 430, height: 932 }], ['768', { width: 768, height: 1024 }], ['ordinateur', { width: 1280, height: 800 }],
  ['rotation', { width: 844, height: 390 }], ['zoom200', { width: 640, height: 400 }, 2], // 1280 × 800 à 200 % = 640 × 400 px CSS
];

async function mesurer(p) {
  return p.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width && r.height && s.visibility !== 'hidden' && s.display !== 'none'; };
    const deborde = [...document.querySelectorAll('button, .menu a, .segments label')].filter((e) => vis(e) && e.scrollWidth > e.clientWidth + 1)
      .map((e) => e.textContent.trim().slice(0, 25));
    // Libellés du menu qui se touchent : chevauchement des boîtes de texte voisines.
    const liens = [...document.querySelectorAll('.menu a')].filter(vis).map((a) => { const r = document.createRange(); r.selectNodeContents(a); const b = [...r.getClientRects()].pop(); return b ? { t: a.textContent.trim(), g: b.left, d: b.right } : null; }).filter(Boolean);
    const collés = []; for (let i = 1; i < liens.length; i++) if (liens[i].g < liens[i - 1].d + 2) collés.push(`${liens[i - 1].t}/${liens[i].t}`);
    // Libellé plus large que son onglet (la pastille de l'onglet actif le couperait).
    const onglets = [...document.querySelectorAll('.menu a')].filter(vis), larg = onglets.map((a) => a.getBoundingClientRect().width);
    if (larg.length && Math.max(...larg) - Math.min(...larg) > 1) deborde.push('onglets de largeurs inégales (la pastille ne suit plus)');
    onglets.forEach((a, i) => { const t = liens[i]; if (t && t.d - t.g > larg[i] - 2) /* 1 px de chaque côté : au-delà, l'arrondi de la pastille rogne les lettres */ deborde.push(`${t.t} (${Math.round(t.d - t.g)} px dans ${Math.round(larg[i])} px)`); });
    const petits = [...document.querySelectorAll('main button, main a.bouton, main select, main input[type=checkbox], .menu a')].filter(vis)
      .filter((e) => { const rs = [e, ...(e.labels || [])].map((x) => x.getBoundingClientRect()), h = Math.max(...rs.map((r) => r.height)), w = Math.max(...rs.map((r) => r.width)); return (h < 44 || w < 43.5) && !e.closest('.mot-touche, .ecoutable'); })
      .map((e) => `${(e.textContent.trim() || e.getAttribute('aria-label') || e.tagName).slice(0, 20)} ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`);
    return { horizontal: document.documentElement.scrollWidth > innerWidth + 1 ? document.documentElement.scrollWidth - innerWidth : 0, deborde, collés, petits: [...new Set(petits)] };
  });
}

async function focusVisible(p) {
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab');
  return p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return 'aucun élément'; const s = getComputedStyle(e); return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' ? 'visible' : `invisible sur ${e.tagName} « ${e.textContent.trim().slice(0, 20)} »`; });
}

(async () => {
  const nav = await chromium.launch();
  const lignes = [], defauts = [];
  for (const mode of ['clair', 'sombre']) for (const [nom, vp, dsf] of FORMATS) {
    const ctx = await nav.newContext({ viewport: vp, deviceScaleFactor: dsf || 1, locale: 'fr-FR' });
    await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, etat(mode));
    const p = await ctx.newPage(); const erreurs = []; p.on('pageerror', (e) => erreurs.push(e.message));
    for (const [ecran, hash] of ECRANS) {
      await p.goto(URL + hash); await p.waitForTimeout(500);
      if (ecran === 'lecon' && await p.getByRole('button', { name: /Commencer/ }).count()) { await p.getByRole('button', { name: /Commencer/ }).first().click(); await p.waitForTimeout(300); }
      // MAD-016 : le premier bouton de l'Accueil est entier au-dessus de la barre d'onglets (téléphone tenu droit)
      const cache = ecran === 'accueil' && vp.height > vp.width ? await p.evaluate(() => { const b = document.querySelector('main .principal').getBoundingClientRect().bottom, m = document.querySelector('.menu').getBoundingClientRect().top; return b > m ? Math.round(b - m) : 0; }) : 0;
      if (ecran !== 'lecon') await p.locator('main details').evaluateAll((l) => l.forEach((x) => { x.open = true; })); // les rubriques repliées sont mesurées aussi
      await constater(ecran, ecran === 'accueil' ? await focusVisible(p) : 'visible', cache);
    }
    // MAD-016 : tous les écrans d'une séance (rappel, leçon, exemples dévoilés, synthèse, bilan), un par un.
    for (const id of SEANCES_LUES) for (const etape of ['objectif', 'comprendre', 'exemples', 'retenir', 'verifier']) {
      const quiz = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'seances', id + '.json'), 'utf8')).quiz;
      await p.goto(URL + '#/'); await p.waitForTimeout(100);
      await p.evaluate((enCours) => { const e = JSON.parse(localStorage.getItem('mam_v1')); e.enCours = enCours; localStorage.setItem('mam_v1', JSON.stringify(e)); history.replaceState(null, '', '#/seance/' + enCours.id); },
        { id, etape, date: auj, tentative: 'aff', vus: [], reponses: etape === 'verifier' ? Object.fromEntries(quiz.map((q) => [q.id, { juste: true }])) : {} });
      await p.reload(); await p.getByRole('button', { name: /Reprendre/ }).click();
      for (let k = 0; k < 60; k++) {
        await p.waitForTimeout(80);
        await constater(`${id}-${etape}-${k}`, await p.evaluate(() => (document.activeElement?.id === 'vue' || document.querySelector('main').contains(document.activeElement)) ? 'visible' : 'perdu au changement d’écran'));
        const suite = p.locator('[data-voir], [data-continuer]'), choix = p.locator('[data-verif] .choix button:not([disabled])'), cont = p.locator('[data-verif]').getByRole('button', { name: 'Continuer' });
        if (await suite.count()) await suite.first().click(); else if (await choix.count()) await choix.first().click(); else if (await cont.count()) await cont.last().click(); else break;
      }
    }
    async function constater(ecran, f, cache = 0) {
      const m = await mesurer(p);
      const pb = [cache && `bouton principal caché de ${cache} px par la barre`, m.horizontal && `défilement horizontal ${m.horizontal} px`, m.deborde.length && `texte qui déborde : ${m.deborde.join(', ')}`, m.collés.length && `libellés collés : ${m.collés.join(', ')}`, f !== 'visible' && `focus ${f}`, m.petits.length && `zones < 44 px : ${m.petits.join(', ')}`, erreurs.length && `erreur JS : ${erreurs.join(' | ')}`].filter(Boolean);
      lignes.push(`| ${mode} | ${nom} | ${ecran} | ${pb.length ? pb.join(' ; ') : 'rien à signaler'} | ${m.petits.length ? m.petits.slice(0, 4).join(', ') + (m.petits.length > 4 ? ` (+${m.petits.length - 4})` : '') : '—'} |`);
      if (pb.length) defauts.push(`${mode} ${nom} ${ecran} : ${pb.join(' ; ')}`);
      if (CAPT) { fs.mkdirSync(CAPT, { recursive: true }); await p.screenshot({ path: path.join(CAPT, `${ecran}-${nom}-${mode}.png`) }); }
    }
    await ctx.close();
  }
  await nav.close();
  console.log('| Thème | Format | Écran | Constat | Zones < 44 px |\n|---|---|---|---|---|\n' + lignes.join('\n'));
  console.log(`\n${defauts.length} défaut(s)`); defauts.forEach((d) => console.log('- ' + d));
  process.exit(defauts.length ? 1 : 0);
})();
