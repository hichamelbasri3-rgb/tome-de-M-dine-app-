// Test de bout en bout : fait les séances B-001 et B-002 dans un vrai navigateur.
// Lancer : (cd app && python3 -m http.server 8765) puis node tests/e2e.js
const { chromium } = require('playwright');
const fs = require('fs');
const SH = process.env.CAPTURES ? process.env.CAPTURES + '/' : require('os').tmpdir() + '/';
const URL = process.env.URL || 'http://localhost:8765/';
const seance = (id) => JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', 'app', 'content') + `/fr/seances/${id}.json`, 'utf8'));
const erreurs = [];
async function repondre(p, item, forme, juste = true) {
  const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite : ' + t.slice(0, 200));
  if (['qcm', 'completer', 'ecoute'].includes(forme)) {
    const bonne = item.choix[item.rep], mauvaise = item.choix.find((c, i) => i !== item.rep);
    await p.locator('.choix button', { hasText: juste ? bonne : mauvaise }).filter({ hasText: new RegExp('^' + (juste ? bonne : mauvaise).replace(/[.?()]/g, '\\$&') + '$') }).first().click();
  } else if (forme === 'vf') {
    await p.getByRole('button', { name: (item.rep === juste) ? 'Vrai' : 'Faux', exact: true }).click();
  } else if (forme === 'relier') {
    for (const [a, b] of item.paires) {
      await p.locator('.colonnes button', { hasText: a }).first().click();
      await p.locator('.colonnes button').filter({ hasText: new RegExp('^' + b.replace(/[()]/g, '\\$&') + '$') }).first().click();
    }
  } else if (forme === 'ordre') {
    for (const m of item.mots) await p.locator('.tuiles button:not([disabled])').filter({ hasText: new RegExp('^' + m.replace(/[?.]/g, '\\$&') + '$') }).first().click();
    await p.getByRole('button', { name: 'Vérifier' }).click();
  } else if (forme === 'libre') {
    await p.locator('textarea').fill(item.modele);
    await p.getByRole('button', { name: 'Voir le corrigé' }).click();
    await p.getByRole('button', { name: 'Juste', exact: true }).click();
    return;
  }
  const txt = await p.locator('.retour strong').innerText();
  if ((txt === 'Juste ✓') !== juste) throw new Error(`réponse attendue ${juste} mais affichée « ${txt} » pour ${JSON.stringify(item).slice(0, 120)}`);
  await p.getByRole('button', { name: 'Continuer' }).click();
}
async function faireSeance(p, id, fauteQuiz = -1) {
  const s = seance(id);
  await p.goto(URL + '#/seance/' + id);
  if (await p.getByRole('button', { name: 'Commencer' }).count()) {
    await p.getByRole('button', { name: 'Commencer' }).click();
    while (await p.getByRole('button', { name: 'Voir la réponse' }).count()) {
      await p.getByRole('button', { name: 'Voir la réponse' }).click();
      await p.getByRole('button', { name: 'Je savais' }).click();
    }
  }
  await p.getByRole('button', { name: 'Passer aux exercices' }).waitFor();
  await p.screenshot({ path: SH + id + '-contenu.png', fullPage: true });
  await p.getByRole('button', { name: 'Passer aux exercices' }).click();
  let k = 0;
  for (const e of s.exercices) for (const it of e.items) {
    if (k++ === 0) await p.screenshot({ path: SH + id + '-ex1.png' });
    if (e.forme === 'relier') await p.screenshot({ path: SH + id + '-relier.png' });
    if (e.forme === 'ordre' && it === e.items[0]) await p.screenshot({ path: SH + id + '-ordre.png' });
    await repondre(p, it, e.forme);
  }
  await p.getByRole('button', { name: 'Commencer le quiz' }).click();
  for (const [i, q] of s.quiz.entries()) await repondre(p, q, q.forme, i !== fauteQuiz);
  await p.getByText('Bilan de la séance').waitFor();
  await p.screenshot({ path: SH + id + '-bilan.png', fullPage: true });
  return await p.locator('main').innerText();
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  p.on('pageerror', (e) => erreurs.push(String(e)));
  await p.goto(URL); await p.getByText('Commencer la séance').waitFor();
  await p.screenshot({ path: SH + 'accueil.png', fullPage: true });
  await p.evaluate(() => document.fonts.ready);
  const police = await p.evaluate(() => [...document.fonts].filter((f) => f.family.includes('Noto Naskh Arabic')).map((f) => f.status));
  console.log('police Noto Naskh Arabic :', police);
  if (!police.includes('loaded')) throw new Error('police arabe non chargée');
  const bilan1 = await faireSeance(p, 'B-001');
  console.log('--- bilan B-001\n' + bilan1);
  let st = await p.evaluate(() => JSON.parse(localStorage.getItem('mam_v1')));
  console.log('cartes', Object.keys(st.cartes).length, 'attente', st.enAttente.length, 'seances', JSON.stringify(st.seances));
  // le lendemain : les cartes sont dues → révision au début de la séance 2, avec une faute au quiz
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('mam_v1')); for (const c of Object.values(s.cartes)) c.due = '2000-01-01'; s.introduits = {}; localStorage.setItem('mam_v1', JSON.stringify(s)); });
  await p.reload();
  const bilan2 = await faireSeance(p, 'B-002', 2);
  console.log('--- bilan B-002\n' + bilan2);
  st = await p.evaluate(() => JSON.parse(localStorage.getItem('mam_v1')));
  console.log('cartes', Object.keys(st.cartes).length, 'boites', JSON.stringify(Object.values(st.cartes).map((c) => c.box)), 'attente', st.enAttente.length, 'erreurs', JSON.stringify(st.erreurs));
  for (const page of ['', 'cartes', 'lexique', 'progres', 'reglages', 'credits']) {
    await p.goto(URL + '#/' + page); await p.waitForTimeout(150);
    await p.screenshot({ path: SH + 'page-' + (page || 'accueil2') + '.png', fullPage: true });
    const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite sur ' + page);
  }
  await p.goto(URL + '#/lexique'); await p.fill('input[type=search]', 'chat'); await p.waitForTimeout(100);
  console.log('lexique "chat":', (await p.locator('main .bloc').innerText()).replace(/\n/g, ' | '));
  await p.locator('main .bloc button', { hasText: '+ carte' }).first().click();
  console.log('après + carte:', (await p.locator('main .bloc').innerText()).replace(/\n/g, ' | '));
  // réglages : translittération désactivée, traduction d'abord
  await p.goto(URL + '#/reglages'); await p.uncheck('#translit'); await p.selectOption('#ordre', 'fr');
  await p.goto(URL + '#/lexique'); await p.waitForTimeout(100);
  console.log('lexique sans translit, fr d’abord:', (await p.locator('.mot').first().innerText()).replace(/\n/g, ' | '));
  // export
  await p.goto(URL + '#/reglages');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Exporter ma progression' }).click()]);
  console.log('export:', dl.suggestedFilename());
  // hors ligne
  const sw = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
  await p.context().setOffline(true); await p.reload(); await p.waitForTimeout(300);
  console.log('SW actif:', sw, '| hors ligne, titre:', await p.locator('main h1').first().innerText());
  console.log('ERREURS CONSOLE:', erreurs.length ? erreurs : 'aucune');
  await b.close();
})().catch((e) => { console.error('ECHEC', e); console.log('ERREURS CONSOLE:', erreurs); process.exit(1); });
